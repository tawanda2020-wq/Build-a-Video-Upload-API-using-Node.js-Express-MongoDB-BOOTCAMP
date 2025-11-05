const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/podcast", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB successfully!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Video Schema
const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
  },
  videoUrl: {
    type: String,
    required: [true, "Video URL is required"],
    trim: true,
  },
  content: {
    type: String,
    default: "",
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Video = mongoose.model("Video", videoSchema);


// POST /api/videos - Add a new video
app.post("/api/videos", async (req, res) => {
  try {
    const { title, videoUrl, content } = req.body;

    // Validation
    if (!title || !videoUrl) {
      return res.status(400).json({
        success: false,
        message: "Title and videoUrl are required fields",
      });
    }

    // Create new video
    const newVideo = new Video({
      title,
      videoUrl,
      content: content || "",
    });

    const savedVideo = await newVideo.save();

    res.status(201).json({
      success: true,
      message: "Video added successfully!",
      data: {
        _id: savedVideo._id,
        title: savedVideo.title,
        videoUrl: savedVideo.videoUrl,
        content: savedVideo.content,
        createdAt: savedVideo.createdAt,
      },
    });
  } catch (error) {
    console.error("Error adding video:", error);
    res.status(500).json({
      success: false,
      message: "Server error while adding video",
      error: error.message,
    });
  }
});

// GET /api/videos - Retrieve all videos
app.get("/api/videos", async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: videos.length,
      data: videos,
    });
  } catch (error) {
    console.error("Error fetching videos:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching videos",
      error: error.message,
    });
  }
});

// GET /api/videos/:id - Get a single video by ID
app.get("/api/videos/:id", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    console.error("Error fetching video:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching video",
      error: error.message,
    });
  }
});

// PUT /api/videos/:id - Update a video
app.put("/api/videos/:id", async (req, res) => {
  try {
    const { title, videoUrl, content } = req.body;
    const updateData = {};

    // Only update fields that are provided
    if (title) updateData.title = title;
    if (videoUrl) updateData.videoUrl = videoUrl;
    if (content !== undefined) updateData.content = content;

    const updatedVideo = await Video.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedVideo) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Video updated successfully!",
      data: updatedVideo,
    });
  } catch (error) {
    console.error("Error updating video:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating video",
      error: error.message,
    });
  }
});

// DELETE /api/videos/:id - Delete a video
app.delete("/api/videos/:id", async (req, res) => {
  try {
    const deletedVideo = await Video.findByIdAndDelete(req.params.id);

    if (!deletedVideo) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Video deleted successfully!",
      data: deletedVideo,
    });
  } catch (error) {
    console.error("Error deleting video:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting video",
      error: error.message,
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
