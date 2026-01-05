// backend/controllers/offrampsController.js
const apiClient = require('../services/offrampsService');
const pool = require('../db');

/**
 * Executes an off-ramp transaction
 * 1. Validates request body
 * 2. Calls off-ramp API
 * 3. Saves transaction to PostgreSQL
 * 4. Returns detailed response
 */
const executeOfframp = async (req, res) => {
  try {
    const { wallet_id, beneficiary_id, amount, asset } = req.body;

    // Basic validation
    if (!wallet_id || !beneficiary_id || !amount || !asset) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: wallet_id, beneficiary_id, amount, asset'
      });
    }

    // Call the off-ramp API
    const response = await apiClient.post('/offramp', {
      wallet_id,
      beneficiary_id,
      amount,
      asset
    });

    const data = response.data.data;

    // Save transaction to PostgreSQL
    await pool.query(
      `INSERT INTO transactions(
        wallet_id, beneficiary_id, reference, amount, asset, status,
        from_amount, to_amount, rate, fee, time_to_arrive
      ) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        wallet_id,
        beneficiary_id,
        data.reference,
        amount,
        asset,
        data.status || 'pending', // use API status if available
        data.from_amount || null,
        data.to_amount || null,
        data.rate || null,
        data.fee || null,
        data.time_to_arrive || null
      ]
    );

    // Return full API response to frontend
    res.status(200).json({
      success: true,
      message: 'Offramp executed successfully',
      data: data
    });

  } catch (err) {
    // Log detailed API error
    console.error('Offramp API error:', err.response?.data || err.message);

    // Return error to frontend with details
    res.status(500).json({
      success: false,
      message: 'Offramp failed',
      error: err.response?.data || err.message
    });
  }
};

module.exports = { executeOfframp };