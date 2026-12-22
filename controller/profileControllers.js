const data = require("../data/database");
const { z } = require('zod')
const schema = require("../schemas/profileSchemas");


exports.getProfileById = (req, res) => {
  const id = schema.pathSchema.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ message: "Enter a Valid ID Number" });
  }
  const profile = data.find((profile) => profile.id === id.data);
  if (!profile) {
    return res.status(404).json({ message: "Profile not found" });
  }
  res.json(profile);
};



exports.getProfiles = (req, res) => {
  const result = schema.userQueries.safeParse(req.query);
  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);
    return res.status(400).json({ success: false, errors: fieldErrors });
  }

  const { page, limit, sort, order, name, age, location } = result.data;
  let filteredProfiles = [...data];
  const sortDir = order === "desc" ? -1 : 1;
  if (name) {
    filteredProfiles = filteredProfiles.filter((profile) =>
      profile.name.toLowerCase().includes(name.toLowerCase()),
    );
  }
  if (age) {
    filteredProfiles = filteredProfiles.filter(
      (profile) => profile.age === age,
    );
  }
  if (location) {
    filteredProfiles = filteredProfiles.filter((profile) =>
      profile.location.toLowerCase().includes(location.toLowerCase()),
    );
  }

  filteredProfiles = filteredProfiles.sort((a, b) => {
    if (typeof a[sort] === "string") {
      return sortDir * a[sort].localeCompare(b[sort]);
    }
    return sortDir * (a[sort] - b[sort]);
  });

  const totalProfiles = filteredProfiles.length;
  const totalPages = Math.ceil(totalProfiles / limit);
  const safePage = Math.min(page, totalPages || 1);
  const pagedProfiles =
    totalPages === 0
      ? []
      : filteredProfiles.slice((safePage - 1) * limit, safePage * limit);

  res.status(200).json({
    totalProfiles,
    totalPages,
    page: safePage,
    limit,
    data: pagedProfiles,
  });
};

exports.postProfile = (req, res) => {
  const id = data.reduce((max, obj) => Math.max(max, obj.id), 0) + 1;  
  const profile = req.body;
  const result = schema.bodySchema.safeParse(profile);
  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);
    return res.status(400).json({ success: false, errors: fieldErrors });
  }
  result.data.id = id;
  data.push(result.data);
  res.status(201).json({ message: "Profile added successfully", profile: result.data });
};

exports.putProfile = (req, res) => {
  const id = schema.pathSchema.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ message: "Enter a valid ID Number" });
  }
  const result = schema.bodySchema.safeParse(req.body);
  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);
    return res.status(400).json({ success: false, errors: fieldErrors });
  }
  const profile = data.find((p) => p.id === id.data);
  if (!profile) {
    res.status(404).json({ message: "Profile not found" });
    return;
  }
  result.data.id = id.data;
  data.splice(data.indexOf(profile), 1, result.data);
  res.status(200).json({
    message: `Profile ${id.data} Updated Successfully`,
    profile: result.data,
  });
};

exports.patchProfile = (req, res) => {
  const id = schema.pathSchema.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ message: "Enter a valid ID Number" });
  }
  const result = schema.patchSchema.safeParse(req.body);
  if (!result.success) {
    const { fieldErrors, formErrors } = z.flattenError(result.error);
    return res.status(400).json({ success: false, errors: {...fieldErrors, ...formErrors} });
  }
  const profile = data.find((p) => p.id === id.data);
  if (!profile) {
    return res.status(404).json({ message: "Profile not found" });
  }

  profile.location = result.data.location || profile.location;
  profile.name = result.data.name || profile.name;
  profile.age = result.data.age ?? profile.age;
  data.splice(data.indexOf(profile), 1, profile);
  res
    .status(200)
    .json({ message: `Profile ${id.data} Updated Successfully`, profile });
};

exports.deleteProfile = (req, res) => {
  const id = schema.pathSchema.safeParse(req.params.id);
  if (!id.success) {
    return res.status(400).json({ message: "Enter a valid ID NUmber" });
  }
  const profile = data.find((p) => p.id === id.data);
  const index = data.indexOf(profile);
  if (!profile) {
    return res.status(404).json({ message: "Profile not found" });
  }
  data.splice(index, 1);
  res.status(204).end();
};

