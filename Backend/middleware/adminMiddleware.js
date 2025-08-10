import userModel from '../model/userModel.js';


const verifyAdmin = async (req, res, next) => {
  const user = await userModel.findById(req.user.id);
  if (!user || user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access only' });
  }
  next();
};

export default verifyAdmin;
