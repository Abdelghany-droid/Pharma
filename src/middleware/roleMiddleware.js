const { db } = require('../config/firebase');

const authorize = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const userId = req.user.uid;
      
      // Fetch user role from Firestore
      const userDoc = await db.collection('users').doc(userId).get();
      
      if (!userDoc.exists) {
        return res.status(403).json({ message: 'Forbidden: User not found in database' });
      }

      const userData = userDoc.data();
      const userRole = userData.role;

      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
      }

      // Attach user data for downstream use
      req.userData = userData;
      next();
    } catch (error) {
      console.error('Authorization Error:', error);
      return res.status(500).json({ message: 'Internal Server Error during authorization' });
    }
  };
};

module.exports = { authorize };
