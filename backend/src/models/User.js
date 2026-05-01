const { query } = require('../config/database');

class User {
  // Create a new user
  static async create(userData) {
    const { name, email, age } = userData;
    const result = await query(
      'INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *',
      [name, email, age]
    );
    return result.rows[0];
  }

  // Get all users
  static async findAll() {
    const result = await query('SELECT * FROM users ORDER BY id');
    return result.rows;
  }

  // Get user by ID
  static async findById(id) {
    const result = await query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0];
  }

  // Update user by ID
  static async update(id, userData) {
    const { name, email, age } = userData;
    const result = await query(
      'UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING *',
      [name, email, age, id]
    );
    return result.rows[0];
  }

  // Delete user by ID
  static async delete(id) {
    const result = await query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

module.exports = User;