const apiClient = require('../services/offrampsService');

const getStatus = async (req, res) => {
  try {
    const { wallet_id, reference } = req.query;

    const response = await apiClient.get('/status/offramp', {
      params: { wallet_id, reference }
    });

    res.status(200).json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch status' });
  }
};

module.exports = { getStatus };
