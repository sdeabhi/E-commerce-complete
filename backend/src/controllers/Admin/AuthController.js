const { uploadFileToS3, updateImageOnS3 } = require('../../middleware/multer');
const { getBcryptEncryption, compareBcryptEncryption, getJwtEncryption } = require('../../middleware/ValidateRequest');
const AdminServices = require('../../services/Admin/AdminServices');
const { Response } = require('../../utils/helpers');

const exportFuns = {};
// Register a new admin
exportFuns.register_admin = async (req, res) => {
    try {
        const { name, email, phone, password, user_role } = req.body;

        const existingAdmin = await AdminServices.findOne({ email });
        if (existingAdmin) {
            return Response.send(req, res, 400, "EMAIL_ALREADY_REGISTERED");
        }

        const hashedPassword = await getBcryptEncryption(password);

        const createPattern = {
            name,
            email,
            phone,
            password: hashedPassword,
            user_role,
        };

        const newAdmin = await AdminServices.create(createPattern);

        // return res.status(201).json({ message: "Admin registered successfully", admin: newAdmin });
        return Response.send(req, res, 200, "ADMIN_CREATE_SUCCESS", newAdmin);
    } catch (err) {
        console.error("Error Occurred:", err);
        const resMsg =
          err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
        return Response.send(req, res, err.statusCode || 500, resMsg);
      }
};

// Login an admin
exportFuns.login_admin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await AdminServices.findOne({ email });
        if (!admin) {
            return Response.send(req, res, 400, "NO_ACCOUNT_EXIST_EMAIL");
        }

        const isPasswordValid = await compareBcryptEncryption(password, admin.password);
        if (!isPasswordValid) {
             return Response.send(req, res, 400, "INVALID_PASSWORD");
        }

        const token = await getJwtEncryption({ id: admin._id, role: admin.user_role });
        admin.auth_token = token;
        await admin.save();

        return Response.send(req, res, 200, "ADMIN_LOGIN_SUCCESS", token);
    } catch (err) {
        console.error("Error Occurred:", err);
        const resMsg =
          err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
        return Response.send(req, res, err.statusCode || 500, resMsg);
      }
};

// Create an admin (restricted to super-admins or specific roles)
exportFuns.CreateAdmin = async (req, res) => {
    try {
        const { name, email,  phone, password, user_role } = req.body;

        const hashedPassword = await getBcryptEncryption(password);

        const createPattern = {
            name,
            email,
            phone,
            password: hashedPassword,
            user_role,
        }

        const newAdmin = await AdminServices.create(createPattern);

        return Response.send(req, res, 200, "ADMIN_CREATE_SUCCESS", newAdmin );
    } catch (err) {
        return res.status(500).json({ message: "Error creating admin", error: err });
    }
};

// Change password
exportFuns.ChangePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;
        const admin = await AdminServices.findOne({ _id: req.user.id });

        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        const isPasswordValid = await compareBcryptEncryption(oldPassword, admin.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Old password is incorrect" });
        }

        const hashedPassword = await getBcryptEncryption(newPassword);
        admin.password = hashedPassword;
        await admin.save();

        return res.status(200).json({ message: "Password changed successfully" });
    } catch (err) {
        return res.status(500).json({ message: "Error changing password", error: err });
    }
};



// Update profile
exportFuns.update_profile = async (req, res) => {
    try {
        const { name, phone } = req.body;
        
        const item_id = req.user.id;
        const findPattern = { _id: item_id, is_deleted: 0 };
        const admin = await AdminServices.findOne(findPattern);

        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        // Handle file upload for profile image
        let profileImageUrl = admin.image;
        if (req.file) {
            profileImageUrl = await updateImageOnS3(req.file, admin.image);
        }

        // Update profile fields if provided
        if (name) admin.name = name;
        if (phone) admin.phone = phone;
        if (profileImageUrl) admin.image = profileImageUrl;

        await admin.save();

        return res.status(200).json({ message: "Profile updated successfully", admin });
    } catch (err) {
        return res.status(500).json({ message: "Error updating profile", error: err });
    }
};



// Logout admin
exportFuns.Logout = async (req, res) => {
    try {
        const admin = await AdminServices.findOne({ _id: req.user.id });

        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        // Clear the auth token
        admin.auth_token = null;
        await admin.save();

        return res.status(200).json({ message: "Logout successful" });
    } catch (err) {
        return res.status(500).json({ message: "Error logging out", error: err });
    }
};


module.exports = exportFuns;
