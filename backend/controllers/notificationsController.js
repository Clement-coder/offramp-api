const apiClient = require('../services/offrampsService');

const getNotifications = async (req, res) => {
  try {
    const { wallet_id, page = 1, type } = req.query;

    const response = await apiClient.get('/notifications', {
      params: { wallet_id, page, type }
    });

    res.status(200).json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch notifications' });
  }
};

module.exports = { getNotifications };
