import FAQ from "../models/FAQ.js";

/** Create FAQ */
export async function createFAQ(req, res) {
  try {
    const { question, answer, tags, sortOrder, isActive, category } = req.body;
    if (!question || !answer) return res.status(400).json({ message: "question and answer are required" });

    const faq = await FAQ.create({ question, answer, tags, sortOrder, isActive, category });
    res.status(201).json(faq);
  } catch (err) {
    console.error("createFAQ error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

/** Read FAQs (with optional search & active filter) */
export async function getFAQs(req, res) {
  try {
    const { active, q, category } = req.query;
    const filter = {};
    if (active === "true") filter.isActive = true;
    if (active === "false") filter.isActive = false;
    if (category && category.trim()) filter.category = category.trim();

    let query = FAQ.find(filter).sort({ sortOrder: 1, createdAt: -1 });
    if (q && q.trim()) {
      const rx = new RegExp(q.trim(), "i");
      query = query.find({ $or: [{ question: rx }, { answer: rx }, { tags: rx }] });
    }
    const list = await query;
    res.json(list);
  } catch (err) {
    console.error("getFAQs error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

/** Read single FAQ */
export async function getFAQById(req, res) {
  try {
    const faq = await FAQ.findById(req.params.id);
    if (!faq) return res.status(404).json({ message: "FAQ not found" });
    res.json(faq);
  } catch (err) {
    console.error("getFAQById error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

/** Update FAQ */
export async function updateFAQ(req, res) {
  try {
    const updated = await FAQ.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "FAQ not found" });
    res.json(updated);
  } catch (err) {
    console.error("updateFAQ error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

/** Delete FAQ */
export async function deleteFAQ(req, res) {
  try {
    const deleted = await FAQ.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "FAQ not found" });
    res.json({ message: "FAQ deleted" });
  } catch (err) {
    console.error("deleteFAQ error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}
