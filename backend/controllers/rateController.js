const apiClient = require('../services/offrampsService');

const getRate = async (req, res) => {
  try {
    const response = await apiClient.get('/rate', { params: { currency: 'NGN' } });
    res.status(200).json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch rate' });
  }
};

module.exports = { getRate };
