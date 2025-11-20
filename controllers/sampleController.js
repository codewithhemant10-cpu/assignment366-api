import Sample from "../models/Sample.js";
import slugify from "slugify";


// 🟢 Get one sample by ID
export const getSampleById = async (req, res) => {
  try {
    const sample = await Sample.findById(req.params.id);
    if (!sample) return res.status(404).json({ message: "Sample not found" });
    res.status(200).json(sample);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// 🟡 Create new sample
export const createSample = async (req, res) => {
  try {
    const { alphabet, items } = req.body;

    // Slug generate
    const updatedItems = items.map((item) => ({
      ...item,
      slug: slugify(item.text, { lower: true, strict: true }),
    }));

    // Check if alphabet exists
    let sample = await Sample.findOne({ alphabet });

    if (sample) {
      // Alphabet exists → push items inside it
      sample.items.push(...updatedItems);
      await sample.save();

      return res.status(200).json({
        message: "Items added to existing alphabet",
        sample,
      });
    }

    // Alphabet does NOT exist → create new sample
    const newSample = new Sample({ alphabet, items: updatedItems });
    await newSample.save();

    res.status(201).json({
      message: "New sample created",
      sample: newSample,
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


// 🟠 Update sample
export const updateSample = async (req, res) => {
  try {
    const body = req.body;

    if (body.items) {
      // 🔥 Regenerate slug when editing items
      body.items = body.items.map((item) => ({
        ...item,
        slug: slugify(item.text, { lower: true, strict: true }),
      }));
    }

    const updated = await Sample.findByIdAndUpdate(req.params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: "Sample not found" });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// 🔴 Delete sample
export const deleteSample = async (req, res) => {
  try {
    const deleted = await Sample.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Sample not found" });

    res.status(200).json({ message: "Sample deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// 🆕 Get sample item by slug
export const getSampleBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    // Find sample that contains an item with this slug
    const sample = await Sample.findOne({ "items.slug": slug });

    if (!sample) return res.status(404).json({ message: "Item not found" });

    // Extract selected item
    const item = sample.items.find((i) => i.slug === slug);

    res.status(200).json({
      sampleId: sample._id,
      alphabet: sample.alphabet,
      item,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// 🟢 Get all samples (Clean Output)
export const getSamples = async (req, res) => {
  try {
    const samples = await Sample.find().sort({ alphabet: 1 });

    // Clean + consistent output for frontend
    const formatted = samples.map((s) => ({
      _id: s._id,
      alphabet: s.alphabet,
      items: s.items.map((i) => ({
        _id: i._id,
        text: i.text,
        link: i.link,
        slug: i.slug,
      })),
    }));

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
