// /**
//  * AdminAuth.js
//  * @description :: Model for the admin database collection
//  */

// const mongoose = require("mongoose");
// const mongoosePaginate = require("mongoose-paginate-v2");
// const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
// const idValidator = require("mongoose-id-validator");
// const bcrypt = require("bcrypt");

// const adminSchema = new mongoose.Schema({
//   username: { type: String, required: true, unique: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   phoneNumber: { type: String },
//   profilePicture: { type: String },

//   fullName: { type: String },
//   address: {
//     street: { type: String },
//     city: { type: String },
//     state: { type: String },
//     zipCode: { type: String },
//     country: { type: String },
//   },
//   emergencyContact: {
//     name: { type: String },
//     phone: { type: String },
//     relationship: { type: String },
//   },

//   role: {
//     type: String,
//     required: true,
//     enum: [
//       "SuperAdmin",
//       "ProductManager",
//       "OrderManager",
//       "CustomerSupport",
//       "MarketingManager",
//     ],
//   },
//   permissions: [{ type: String }],

//   isActive: { type: Boolean, default: true },
//   lastLogin: { type: Date },
//   loginAttempts: { type: Number, default: 0 },
//   passwordResetToken: { type: String },
//   passwordResetExpires: { type: Date },

//   twoFactorEnabled: { type: Boolean, default: false },
//   twoFactorSecret: { type: String },

//   notifications: [
//     {
//       message: { type: String },
//       type: { type: String },
//       createdAt: { type: Date, default: Date.now },
//       isRead: { type: Boolean, default: false },
//     },
//   ],
//   auth_token: { type: String, default: "" },

//   isSuperAdmin: { type: Boolean, default: false },
//   lastPasswordChange: { type: Date },
//   failedLoginAttempts: [{ type: Date }],
//   accountLocked: { type: Boolean, default: false },
//   loginExpiration: { type: Date },

//   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
//   updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date },
// });

// // Add plugins
// adminSchema.plugin(mongoosePaginate);
// adminSchema.plugin(aggregatePaginate);
// adminSchema.plugin(idValidator);

// // Password hashing middleware
// adminSchema.pre("save", async function (next) {
//   if (this.isModified("password")) {
//     this.password = await bcrypt.hash(this.password, 10);
//   }
//   next();
// });

// module.exports = mongoose.model("Admin", adminSchema);











"use strict";

const mongoose = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
const { lowerCase } = require("lodash");
// const idValidator = require("mongoose-id-validator");

// define schema
const AdminsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name must be provided'],
        maxlength: 30,
        trim: true,
    },
    email: {
        type: String,
        trim: true,
        required: [true, "Email must be provided."],
        lowerCase: true,
        // validate(value) {
        //     if (value && !validator.isEmail(value)) {
        //         throw new Error("Email have invalid format.")
        //     }
        // }
    },
    phone: {
        type: String,
        trim: true,
        required: [true, "Phone must be provided."],
    },
    password: {
        type: String,
        trim: true,
        required: [true, "Password must be provided."],
    },
    user_role: {
        type: String,
        enum: ["admin", "subadmin"],
        required: [true, "User role must be provided."]
    },

    image: { type: String, default: "" },
    user_permissions: { type: String },

    auth_token: { type: String, default: "" },
    last_login_time: { type: Date },

    is_active: { type: Number, enum: [1, 0], default: 0 },
    is_deleted: { type: Number, enum: [1, 0], default: 0 },

}, {
    timestamps: true,
    minimize: false,
});

// Add plugins
AdminsSchema.plugin(mongoosePaginate);
AdminsSchema.plugin(aggregatePaginate);
// AdminsSchema.plugin(idValidator);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = mongoose.model('admins', AdminsSchema);