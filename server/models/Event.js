const mongoose = require("mongoose");



const ticketTierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  quantity: {
    type: Number,
    required: true,
    min: 1,
  },

  sold: {
    type: Number,
    default: 0,
  },
});


const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Music",
        "Technology",
        "Business",
        "Education",
        "Sports",
        "Religious",
        "Comedy",
        "Others",
      ],
    },

    venue: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    eventDate: {
      type: Date,
      required: true,
    },

    eventTime: {
      type: String,
      required: true,
    },

    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    capacity: {
      type: Number,
      required: true,
      min: 1,
    },

    ticketTiers: {
      type: [ticketTierSchema],
      required: true,
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "At least one ticket tier is required.",
      },
    },

    coverImage: {
      type: String,
      trim: true,
      default: "",
    },

    galleryImages: {
      type: [String],
      default: [],
    },

    organizerName: {
      type: String,
    },

    status: {
      type: String,
      enum: ["draft", "pending", "published", "cancelled", "rejected"],
      default: "draft",
    },

    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);


module.exports = mongoose.model("Event", eventSchema);