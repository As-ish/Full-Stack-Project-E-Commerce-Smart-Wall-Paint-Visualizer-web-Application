const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
    maxlength: [100, 'Project name cannot exceed 100 characters']
  },
  roomType: {
    type: String,
    enum: ['living_room', 'bedroom', 'kitchen', 'bathroom', 'office', 'dining_room', 'other'],
    default: 'living_room'
  },
  walls: {
    wall1: { type: String, default: '#FFFFFF' },
    wall2: { type: String, default: '#FFFFFF' },
    wall3: { type: String, default: '#FFFFFF' },
    wall4: { type: String, default: '#FFFFFF' },
    ceiling: { type: String, default: '#FFFFFF' }
  },
  selectedColors: [{
    name: String,
    hex: String,
    brand: String
  }],
  roomImage: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Project', projectSchema);
