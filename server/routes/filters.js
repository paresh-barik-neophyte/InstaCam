const express = require('express');
const router = express.Router();
const filtersData = require('../data/filters.json');

// GET all filters
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      count: filtersData.filters.length,
      data: filtersData.filters
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching filters',
      error: error.message
    });
  }
});

// GET single filter by ID
router.get('/:id', (req, res) => {
  try {
    const filter = filtersData.filters.find(f => f.id === req.params.id);
    
    if (!filter) {
      return res.status(404).json({
        success: false,
        message: 'Filter not found'
      });
    }
    
    res.json({
      success: true,
      data: filter
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching filter',
      error: error.message
    });
  }
});

module.exports = router;
