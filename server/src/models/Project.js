import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    highlights: [String],
    tech: [String],
    category: { type: String, enum: ['fullstack', 'realtime', 'frontend'], default: 'fullstack' },
    liveUrl: String,
    repoUrl: String,
    accent: { type: String, default: '#7c3aed' },
    emoji: { type: String, default: '🚀' },
    order: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
