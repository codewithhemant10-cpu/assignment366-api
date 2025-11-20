import Sampledetails from "../models/SampleDetails.js";
import Sample from "../models/Sample.js";
import slugify from "slugify";

// Helper: Populate item and sample info
const populateItemTextFullSample = async (detail) => {
  try {
    const sample = await Sample.findOne({ "items._id": detail.sampleItemId });
    let itemText = "N/A";
    let itemObj = null;

    if (sample) {
      const foundItem = sample.items.find(
        (item) => item._id.toString() === detail.sampleItemId.toString()
      );
      itemText = foundItem ? foundItem.text : "N/A";
      itemObj = foundItem;
    }

    const detailObj = detail.toObject();
    detailObj.sampleItemId = {
      _id: detail.sampleItemId,
      text: itemText,
      item: itemObj,
      sample: sample ? { _id: sample._id, name: sample.name } : null,
    };

    return detailObj;
  } catch (err) {
    console.error("Error populating item and sample:", err);
    return detail;
  }
};

// Helper: Generate unique slug
const generateUniqueSlug = async (baseSlug) => {
  let slug = baseSlug;
  let counter = 1;
  while (await Sampledetails.findOne({ slug })) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }
  return slug;
};

// CREATE SampleDetail
export const createSampleDetail = async (req, res) => {
  try {
    const {
      sampleItemId,
      SampledetailsDetails,
      titleDescriptionSections1,
      features,
      titleDescriptionSections2,
      lockedSections,
      isPublished,
    } = req.body;

    const sample = await Sample.findOne({ "items._id": sampleItemId });
    const item = sample?.items.find((i) => i._id.toString() === sampleItemId.toString());

    let baseSlug = item?.slug || slugify(SampledetailsDetails.topic || "sample-detail", { lower: true, strict: true });
    const slug = await generateUniqueSlug(baseSlug);

    const newDetail = new Sampledetails({
      sampleItemId,
      SampledetailsDetails,
      titleDescriptionSections1,
      features,
      titleDescriptionSections2,
      lockedSections,
      isPublished: isPublished || false,
      slug,
    });

    await newDetail.save();
    const populatedDetail = await populateItemTextFullSample(newDetail);

    res.status(201).json(populatedDetail);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// GET ALL SampleDetails
export const getAllSampleDetails = async (req, res) => {
  try {
    const details = await Sampledetails.find().sort({ createdAt: -1 });
    const populatedDetails = await Promise.all(details.map(populateItemTextFullSample));
    res.status(200).json(populatedDetails);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// GET SampleDetail by ID
export const getSampleDetailById = async (req, res) => {
  try {
    const detail = await Sampledetails.findById(req.params.id);
    if (!detail) return res.status(404).json({ message: "SampleDetail not found" });
    const populatedDetail = await populateItemTextFullSample(detail);
    res.status(200).json(populatedDetail);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


// UPDATE SampleDetail
export const updateSampleDetail = async (req, res) => {
  try {
    const {
      sampleItemId,
      SampledetailsDetails,
      titleDescriptionSections1,
      features,
      titleDescriptionSections2,
      lockedSections,
      isPublished,
    } = req.body;

    const detail = await Sampledetails.findById(req.params.id);
    if (!detail) return res.status(404).json({ message: "SampleDetail not found" });

    // Check if topic changed
    const oldTopic = detail.SampledetailsDetails?.topic;
    const newTopic = SampledetailsDetails?.topic;

    detail.sampleItemId = sampleItemId || detail.sampleItemId;
    detail.SampledetailsDetails = SampledetailsDetails || detail.SampledetailsDetails;
    detail.titleDescriptionSections1 = titleDescriptionSections1 || detail.titleDescriptionSections1;
    detail.features = features || detail.features;
    detail.titleDescriptionSections2 = titleDescriptionSections2 || detail.titleDescriptionSections2;
    detail.lockedSections = lockedSections || detail.lockedSections;
    detail.isPublished = isPublished !== undefined ? isPublished : detail.isPublished;

   

    await detail.save();
    const populatedDetail = await populateItemTextFullSample(detail);

    res.status(200).json(populatedDetail);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


// DELETE SampleDetail
export const deleteSampleDetail = async (req, res) => {
  try {
    const detail = await Sampledetails.findByIdAndDelete(req.params.id);
    if (!detail) return res.status(404).json({ message: "SampleDetail not found" });
    res.status(200).json({ message: "SampleDetail deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// GET SampleDetail by Slug
export const getSampleDetailBySlug = async (req, res) => {
  try {
    const detail = await Sampledetails.findOne({ slug: req.params.slug });
    if (!detail) return res.status(404).json({ message: "Sample detail not found" });

    const populatedDetail = await populateItemTextFullSample(detail);
    res.status(200).json(populatedDetail);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
