import mongoose from "mongoose";
import { GROUPS, LINK_KEYS, MEMBER_FIELDS, SLUG_PATTERN, validateMember } from "../../../client/src/data/memberSchema.js";

// Mongoose model of a team member. The shape mirrors client/src/data/memberSchema.js; the rules
// are not copied: the document is also checked with that file's validateMember, so the site and
// the database cannot disagree about what a valid member is. Photos arrive in Phase 4.
const text = { type: String, trim: true };
const keyValue = { type: mongoose.Schema.Types.Mixed };

const memberSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, match: SLUG_PATTERN },
    name: { ...text, required: true },
    group: { type: String, required: true, enum: GROUPS.map((group) => group.id) },
    role: text,
    order: Number,
    degree: text,
    semester: text,
    distro: text,
    desktop: text,
    editor: text,
    terminal: text,
    hardware: keyValue,
    peripherals: keyValue,
    links: Object.fromEntries(LINK_KEYS.map((key) => [key, String])),
    theme: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true, strict: "throw" },
);

memberSchema.pre("validate", function checkWithSharedRules() {
  const data = Object.fromEntries(MEMBER_FIELDS.map((field) => [field, this.get(field)]).filter(([, value]) => value != null));
  if (data.links) data.links = this.toObject().links;
  for (const message of validateMember(this.slug, data)) this.invalidate("member", message);
});

export const Member = mongoose.model("Member", memberSchema);
