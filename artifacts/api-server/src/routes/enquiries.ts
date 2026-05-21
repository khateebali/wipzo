import { Router, type IRouter } from "express";
import { db, enquiriesTable } from "@workspace/db";
import { insertEnquirySchema } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/enquiries", async (req, res) => {
  try {
    const parsed = insertEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      return;
    }
    const [enquiry] = await db.insert(enquiriesTable).values(parsed.data).returning();
    res.status(201).json(enquiry);
  } catch (err) {
    req.log?.error(err, "Failed to save enquiry");
    res.status(500).json({ error: "Failed to save enquiry" });
  }
});

router.get("/enquiries", async (req, res) => {
  try {
    const enquiries = await db.select().from(enquiriesTable).orderBy(desc(enquiriesTable.createdAt));
    res.json(enquiries);
  } catch (err) {
    req.log?.error(err, "Failed to fetch enquiries");
    res.status(500).json({ error: "Failed to fetch enquiries" });
  }
});

export default router;
