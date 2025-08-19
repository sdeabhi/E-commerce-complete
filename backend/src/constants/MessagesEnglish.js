module.exports = {
    // HTTP ERRORS
    BAD_REQUEST: "Bad Request", // 400
    UNAUTHORIZED: "Unauthorized", // 401
    PAYMENT_REQUIRED: "Payment Required", // 402
    FORBIDDEN: "Forbidden", // 403
    NOT_FOUND: "Not Found", // 404
    REQUEST_TIMEOUT: "Request Timeout", // 408
    INTERNAL_SERVER_ERROR: "Internal Server Error", // 500

    // HTTP ERROR MESSAGES
    LOGIN_SESSION_EXPIRED:
        "Login session expired. Please login again to continue", // 408
    AUTH_TOKEN_MISSING: "Authorization Failed. Auth Token Missing", // 401
    NOT_ALLOW_ACCESS_WEBSERVICES: "You are not allowed to access webservices", // 401
    PERMISSION_DENIED: "Permission denied to perform this action", // 403
    INVALID_USER_ACCESS: "Invalid User Access",
    INVALID_TOKEN:'Please enter valid token',
    EXPIRED_TOKEN:"Token is expired",

    // PROFILE
    NO_ACCOUNT_EXIST_EMAIL_PHONE:
        "No account is associated with provided Email/Phone",
    NO_ACCOUNT_EXIST_EMAIL: "No account is associated with provided email",
    NO_ACCOUNT_EXIST_PHONE: "No account is associated with provided phone",
    PHONE_ALREADY_REGISTERED:
        "An account is already associated with provided phone number",
    EMAIL_ALREADY_REGISTERED:
        "An account is already associated with provided email address",
    EMAIL_ALREADY_REGISTERED_FB:
        "You are already registered with this email address through your facebook account",
    EMAIL_ALREADY_REGISTERED_GOOGLE:
        "You are already registered with this email address through your google account",

    NEW_EMAIL_ALREADY_EXIST: "New email address is already exist",
    NEW_PHONE_ALREADY_EXIST: "New phone number is already exist",

    VERIFY_OTP:
        "Please verify OTP which is sent to your provided email / phone number",
    OTP_SENT_ON_EMAIL: "OTP has sent to your email",
    OTP_SENT_ON_PHONE: "OTP has sent to your phone",
    OTP_SENT_ON_USERNAME: "OTP has sent to your provided details",
    OTP_SENT_ON_EMAIL_PHONE: "OTP has sent to your provided email / phone number",
    PROVIDE_DIFFERENT_EMAIL: "Please provide a different email",
    PROVIDE_DIFFERENT_PHONE: "Please provide a different phone",
    RESET_LINK_SENT:"Reset password link has been sent",
    PASSWORD_RESET_SUCCESS:"Password has been reset successfully",

    LOGIN_SUCCESS: "You have logged in successfully",
    LOGOUT_SUCCESS: "You have logged out successfully",
    OTP_VERIFY_SUCCESS: "OTP has verified successfully",
    WAIT_FOR_ADMIN_APPROVAL:
        "Your profile submited successfully. You will be able to login after your account approved from administrator",
    CHANGE_PASSWORD_SUCCESS: "You have changed password successfully",
    CHANGE_EMAIL_SUCCESS: "You have changed email successfully",
    CHANGE_PHONE_SUCCESS: "You have changed phone successfully",
    CHANGE_PROFILE_SUCCESS: "You have changed your profile successfully",
    CHANGE_NOTIFICATION_SUCCESS:
        "You have changed notification settings successfully",
    CHANGE_PROFILE_IMAGE_SUCCESS: "Your profile image has changed successfully",

    ACCOUNT_IS_DEACTIVATE:
        "Your account has deactivated. Please contact to Administration",
    ACCOUNT_IS_DELETED:
        "Your account has removed. Please contact to Administration",
    ACCOUNT_IS_NOT_VERIFIED: "Your account is not verified yet",
    WAIT_FOR_ACCOUNT_APPROVAL: "Your account is not verified yet",

    INVALID_LOGIN_CREDENTIALS: "Login credentials are invalid",
    INVALID_USERNAME: "Invalid Username. No account exist with provided username",
    INVALID_EMAIL: "Invalid Email. No account exist with this email",
    INVALID_PHONE:
        "Invalid Phone Number. No account exist with this phone number",
    INVALID_USERNAME_EMAIL: "Invalid Username/Email. No account exist",
    INVALID_OTP: "Invalid OTP",
    INVALID_OLD_PASSWORD: "Your old password is incorrect",
    INVALID_PASSWORD: "Your password is incorrect",
    INVALID_CURRENT_PASSWORD: "Your password is incorrect",
    INVALID_CONFIRM_EMAIL: "Confirm email should match with the new email",
    EMAIL_IS_BLANK:
        "Email address is empty. Please provide a valid email address",

    // USER
    USER_NOT_EXIST: "User doesn't exist",
    USER_CREATE_SUCCESS: "User has created successfully",
    USER_UPDATE_SUCCESS: "User details has updated successfully",
    USER_STATUS_UPDATE_SUCCESS: "User status has updated successfully",
    USER_DELETE_SUCCESS: "User has deleted successfully",
    NO_USERS_EXIST: "No users found",

    INVALID_OTP_REQUEST: "Invalid OTP Request",
    INVALID_USER_REQUEST: "Invalid User Request",
    INVALID_UPDATE_REQUEST: "Invalid Update Request",
    INVALID_IMAGE_FORMAT:
        "Invalid Image File Format. Only JPG, JPEG, PNG format are allowed",
    INVALID_VIDEO_FORMAT:
        "Invalid Video File Format. Only mp4 format are allowed",
    INVALID_DOC_FORMAT: "Invalid File Format. Only PDF format are allowed",
    INVALID_ADDRESS: "Invalid Address",
    REQUIRED_ADDRESS_FIELDS_EMPTY: "Required address fields cannot be empty",
    FIELD_CANNOT_BE_EMPTY: "This field cannot be empty",
    INAVLID_START_DATE: "Start date shouldn't be a past date",
    INAVLID_END_DATE: "End date should be greater than start date",
    MAX_QTY_LESS_THAN_USED_QTY:
        "Max quantity should be greater than used quantity",
    NOT_ALLOW_TO_CHANGE_PASSWORD:
        "You are not allowed to changed password. You can login via social links only",
    NO_NOTIFICATIONS_EXIST: "No notifications yet",
    CONTACT_REQUEST_SUCCESS: "Your request has submitted successfully",
    ADMIN_NOT_EXIST: "Admin doesn't exist",

    USER_CAN_ACTIVE_AFTER_VERIFIED:
        "User has not verified the account. You can activate only verified users",

    // ADMINS
    ADMIN_CREATE_SUCCESS: "admin has created successfully",
    ADMIN_LOGIN_SUCCESS: "admin has login successfully",
    ADMIN_UPDATE_SUCCESS: "admin details has updated successfully",
    ADMIN_STATUS_UPDATE_SUCCESS: "admin status has changed successfully",
    ADMIN_DELETE_SUCCESS: "admin has deleted successfully",
    ADMIN_INVALID_REQUEST: "Invalid  admin Request",
    
    // SUB ADMINS
    SUBADMIN_CREATE_SUCCESS: "Sub admin has created successfully",
    SUBADMIN_UPDATE_SUCCESS: "Sub admin details has updated successfully",
    SUBADMIN_STATUS_UPDATE_SUCCESS: "Sub admin status has changed successfully",
    SUBADMIN_DELETE_SUCCESS: "Sub admin has deleted successfully",
    SUBADMIN_INVALID_REQUEST: "Invalid Sub admin Request",

    // ADDRESSES
    ADDRESS_CREATE_SUCCESS: "Address has created successfully",
    ADDRESS_UPDATE_SUCCESS: "Address details has updated successfully",
    ADDRESS_DEFAULT_SUCCESS: "Address set as default successfully",
    ADDRESS_DELETE_SUCCESS: "Address has deleted successfully",
    ADDRESS_INVALID_REQUEST: "Invalid Address Request",

    // CARDS
    CARD_DELETE_SUCCESS: "Card has deleted successfully",
    CARD_INVALID_REQUEST: "Invalid Card Request",

    // BANNERS
    BANNER_CREATE_SUCCESS: "Banner has created successfully",
    BANNER_UPDATE_SUCCESS: "Banner details has updated successfully",
    BANNER_STATUS_UPDATE_SUCCESS: "Banner status has changed successfully",
    BANNER_DELETE_SUCCESS: "Banner has deleted successfully",
    BANNER_INVALID_REQUEST: "Invalid Banner Request",

    // CATEGORY
    CATEGORY_CREATE_SUCCESS: "Category has created successfully",
    CATEGORY_UPDATE_SUCCESS: "Category details has updated successfully",
    CATEGORY_STATUS_UPDATE_SUCCESS: "Category status has changed successfully",
    CATEGORY_DELETE_SUCCESS: "Category has deleted successfully",
    CATEGORY_INVALID_REQUEST: "Invalid Category Request",
    CATEGORY_ALREADY_EXIST: "Category is already exist",
    CATEGORY_CANNNOT_DELETE_DUE_TO_SERVICES:
        "Category cannot be delete because it's associated with any services data",
    INVALID_CATEGORY_EXIST_FOR_EXPRESS_DELIVERY:
        "There are some items in your cart for which express delivery not available",

    // SUBCATEGORY
    SUBCATEGORY_CREATE_SUCCESS: "Sub category has created successfully",
    SUBCATEGORY_UPDATE_SUCCESS: "Sub category details has updated successfully",
    SUBCATEGORY_STATUS_UPDATE_SUCCESS:
        "Sub category status has changed successfully",
    SUBCATEGORY_DELETE_SUCCESS: "Sub category has deleted successfully",
    SUBCATEGORY_INVALID_REQUEST: "Invalid Sub category Request",
    SUBCATEGORY_ALREADY_EXIST: "Sub category is already exist",

    // PROMOCODES
    PROMOCODE_CREATE_SUCCESS: "Promocode has created successfully",
    PROMOCODE_UPDATE_SUCCESS: "Promocode details has updated successfully",
    PROMOCODE_STATUS_UPDATE_SUCCESS: "Promocode status has changed successfully",
    PROMOCODE_DELETE_SUCCESS: "Promocode has deleted successfully",
    NEW_PROMOCODE_ALREADY_EXIST: "New Promocode is already exist",
    PROMOCODE_ALREADY_EXIST: "Promocode is already exist",
    PROMOCODE_INVALID_REQUEST: "Invalid Promocode Request",
    PROMOCODE_INVALID: "Invalid Promocode",
    PROMOCODE_EXPIRED: "Promocode has been expired",
    INVALID_PROMOCODE_VENDOR:
        "This promocode is not applicable for selected vendor",
    INVALID_PROMOCODE_VENDOR_PICKUP_DISTANCE:
        "This promocode is not applicable for pickup distance from selected vendor",
    INVALID_PROMOCODE_VENDOR_DELIVERY_DISTANCE:
        "This promocode is not applicable for delivery distance from selected vendor",
    INVALID_PROMOCODE_MIN_AMOUNT:
        "This promocode is not applicable for current sub total amount",

    // CART ITEMS
    SERVICE_NOT_AVAILABLE: "Vendor is not available",
    INVALID_SERVICE_ITEMS_EXIST: "Invalid product",
    CARTITEM_ADD_SUCCESS: "An item has added to the basket successfully",
    CARTITEM_UPDATE_SUCCESS: "Basket has updated successfully",
    CARTITEM_REMOVE_SUCCESS: "Basket item has removed successfully",
    CART_CLEAR_SUCCESS: "Basket has cleared successfully",
    CART_IS_EMPTY: "No items in your basket",
    ITEM_NOT_EXIST: "Item doesn't exist",
    ITEM_QUANTITY_EXCEEDED: "Item exceeded the maximum available quantity limit",
    CART_ITEMS_QUANTITY_EXCEEDED:
        "There are some items exceeded the maximum available quantity limit",
    ADD_ITEM_VENDOR_RESTRICTION:
        "You are allow to add items of only one vendor at a time into the basket",
    INVALID_CARTITEM_REQUEST: "Invalid basket Request",
    INVALID_CARTITEM_QUANTITY: "Invalid cart item quantity",
    ADD_ITEM_VERTICAL_RESTRICTION:"You can not add product from another vertical",

    // FAVOURITE / UNFAVOURITE
    FAVOURITE_SUCCESS: "Added to Favorite",
    UNFAVOURITE_SUCCESS: "Removed from favorite",

    // FAVOURITE / UNFAVOURITE
    FAVOURITE_SUCCESS: "Added to Favorite",
    UNFAVOURITE_SUCCESS: "Removed from favorite",

    // SERVICES
    SERVICE_ALREADY_EXIST: "Service is already exist for selected sub category",
    SERVICE_CREATE_SUCCESS: "Service has created successfully",
    SERVICE_UPDATE_SUCCESS: "Service has updated successfully",
    SERVICE_STATUS_UPDATE_SUCCESS: "Service status has changed successfully",
    SERVICE_DELETE_SUCCESS: "Service has deleted successfully",
    SERVICE_INVALID_REQUEST: "Invalid Service Request",


    // PRODUCTS
    PRODUCT_CREATE_SUCCESS: "Item has added successfully",
    PRODUCT_UPDATE_SUCCESS: "Item has updated successfully",
    PRODUCT_STATUS_UPDATE_SUCCESS: "Item status has changed successfully",
    PRODUCT_DELETE_SUCCESS: "Item has deleted successfully",
    PRODUCT_INVALID_REQUEST: "Invalid item Request",

    // ORDERS
    ORDER_INVALID_REQUEST: "Invalid Order Request",
    INVALID_PICKUP_DATE: "Pickup date can't be a past date",
    INVALID_PICKUP_ADDRESS: "Pickup address is invalid",
    INVALID_DELIVERY_ADDRESS: "Delivery address is invalid",
    INVALID_DELIVERY_DATE: "Delivery date can't be a past date",
    INVALID_CASH_PAYMENT_METHOD: "Payment by cash is not allowed yet",
    INVALID_CASH_PAYMENT_AMOUNT:
        "The amount to be paid exceeds the limit of the allowable amount in cash",
    INVALID_CARD_PAYMENT_AMOUNT:
        "The amount to be paid should be less than 999 OMR",
    ORDER_PLACED_SUCCESS: "Order has placed successfully",
    ORDER_CANNOT_CANCEL: "You cannot cancel the order now",
    ORDER_CANCEL_SUCCESS: "Order has cancelled successfully",
    ORDER_ACCEPT_SUCCESS: "Order has accepted successfully",
    ORDER_REJECT_SUCCESS: "Order has rejected successfully",
    ORDER_PICKEDUP_SUCCESS: "Order has picked up successfully",
    ORDER_RECEIVED_SUCCESS: "Order has received successfully",
    ORDER_IN_PROCESS_SUCCESS: "Order has moved to process successfully",
    ORDER_FINISHED_SUCCESS: "Order has finished successfully",
    ORDER_DELIVERY_AVAILIBILITY_ACCEPT:
        "Your Availability to receive your order has been confirmed successfully",
    ORDER_DELIVERY_AVAILIBILITY_REJECT:
        "Order delivery time has updated successfully",
    ORDER_OUT_FOR_DELIVERY_SUCCESS: "Order has out for delivery successfully",
    ORDER_DELIVERED_SUCCESS: "Order has delivered successfully",
    ORDER_DRIVER_REQUESTED_SUCCESS: "Request sent to the driver successfully",
    ORDER_DRIVER_REMOVED_SUCCESS: "Driver has removed successfully",
    ORDER_FEEDBACK_SUCCESS: "Thank you for feedback",
    FEEDBACK_ALREADY_EXIST:
        "You have already provided the feedback for this user",
    ORDER_DELAY_REASON_REQUIRED: "Please provide a valid reason for delay",
    ORDER_REASON_REQUIRED: "Please provide a valid reason",
    ORDER_ACCEPT_DENIED:
        "You can't accept this order because you already have an another order",

    // MONEY CLAIMS
    MONEY_CLAIMS_CREATE_SUCCESS:
        "You have requested for claim money successfully",
    MONEY_CLAIMS_ACCEPTED: "Money claim request has been accepted successfully",
    MONEY_CLAIMS_REJECTED: "Money claim request has been rejected successfully",
    MONEY_CLAIMS_INSUFFICIENT_AMOUNT:
        "The available amount is insufficient as per your claim request",
    MONEY_CLAIMS_THRESHOLD_LIMIT:
        "The available amount must be more than threshold limit",
    MONEY_CLAIMS_INVALID_REQUEST: "Invalid Money Claim Request",

    // NOTIFICATION
    NOTIFICATIONS_SENT_SUCCESS: "Notification has sent successfully",

    // SETTINGS
    SETTINGS_UPDATE_SUCCESS: "Settings has updated successfully",
    SETTINGS_NOT_EXIST: "Settings data not found",

    // ENQUIRIES
    ENQUIRY_CREATE_SUCCESS: "Your inquiry has submitted successfully",
    INVALID_ENQUIRY_REQUEST: "Invalid Inquiry Request",

    // CONTENT
    CONTENT_UPDATE_SUCCESS: "Content has updated successfully",
    INVALID_CONTENT_KEY: "Invalid content key",
    NOT_ALLOW_CONTENT_KEY: "Not allowed to update content with this key",

    // FAQS
    FAQ_CREATE_SUCCESS: "FAQ has created successfully",
    FAQ_UPDATE_SUCCESS: "FAQ has updated successfully",
    FAQ_STATUS_UPDATE_SUCCESS: "FAQ status has changed successfully",
    FAQ_DELETE_SUCCESS: "FAQ has deleted successfully",
    INVALID_FAQ_REQUEST: "Invalid FAQ Request",

    // NOTIFICATIONS
    NOTIFICATION_CREATE_SUCCESS: "Notification has created successfully",
    NOTIFICATION_UPDATE_SUCCESS: "Notification has updated successfully",
    NOTIFICATION_STATUS_UPDATE_SUCCESS:
        "Notification status has changed successfully",
    NOTIFICATION_DELETE_SUCCESS: "Notification has deleted successfully",
    INVALID_NOTIFICATION_REQUEST: "Invalid Notification Request",

    // BRAND
    BRAND_CREATE_SUCCESS: "Brand has created successfully",
    BRAND_UPDATE_SUCCESS: "Brand details has updated successfully",
    BRAND_STATUS_UPDATE_SUCCESS: "Brand status has changed successfully",
    BRAND_DELETE_SUCCESS: "Brand has deleted successfully",
    BRAND_INVALID_REQUEST: "Invalid Brand Request",
    BRAND_ALREADY_EXIST: "Brand is already exist",
    BRAND_CANNNOT_DELETE_DUE_TO_SERVICES:
        "Brand cannot be delete because it's associated with any services data",
    INVALID_BRAND_EXIST_FOR_EXPRESS_DELIVERY:
        "There are some items in your cart for which express delivery not available",

    // PAYMENT SETTING
    PAYMENTSETTING_UPDATE_SUCCESS: "Payment setting has updated successfully",
    INVALID_PAYMENTSETTING_KEY: "Invalid Payment setting key",
    NOT_ALLOW_PAYMENTSETTING_KEY:
        "Not allowed to update Payment setting with this key",

    EMAILTEMPLATE_UPDATE_SUCCESS: "Email template has updated successfully",
    INVALID_EMAILTEMPLATE_KEY: "Invalid Email template key",
    NOT_ALLOW_EMAILTEMPLATE_KEY:
        "Not allowed to update Email template with this key",
    STORE_PROFILE_UPDATE:
        "Store profile updated successfully",


    //GROUPS
    GROUP_CREATE_SUCCESS: "Group has created successfully",
    GROUP_UPDATE_SUCCESS: "Group has updated successfully",
    GROUP_DELETE_SUCCESS: "Group has deleted successfully",
    INVALID_GROUP_REQUEST: "Invalid Group Request",

    //PERMISSION
    PERMISSION_CREATE_SUCCESS: "Permission has created successfully",
    PERMISSION_UPDATE_SUCCESS: "Permission has updated successfully",
    PERMISSION_DELETE_SUCCESS: "Permission has deleted successfully",
    INVALID_PERMISSION_REQUEST: "Invalid Permission Request",

    //GROUP-PERMISSION
    GROUP_PERMISSION_UPDATE_SUCCESS: "Group Permission has been Updated successfully",
    GROUP_MEMBER_CREATE_SUCCESS: "Member Added to Group successfully",
    GROUP_MEMBER_UPDATED_SUCCESS: "Member Updated Scuessfully ",
    GROUP_MEMBER_DELETE_SUCCESS: "Member Deleted  successfully",

    // Offer Management
    OFFER_ALREADY_REGISTERED: "An offer is already already exist",
    OFFER_CREATE_SUCCESS: "Offer has created successfully",
    OFFER_INVALID_REQUEST: "Invalid Offer Request",
    OFFER_STATUS_UPDATE_SUCCESS: "Offer status has updated successfully",
    OFFER_UPDATE_SUCCESS: "Offer details has updated successfully",

    //wishlist
    INVALID_WISHLISTITEM_REQUEST: "Invalid Wishlist Request",
    WISHLIST_CLEAR_SUCCESS: "Wishlist Item has cleared successfully",
    INVALID_WISHLISTITEM_QUANTITY: "Invalid Wishlist Item Request",
    WISHLISTITEM_ADD_SUCCESS: "An item has added to the Wishlist successfully",
    WISHLISTITEM_REMOVE_SUCCESS: "Wishlis item has removed successfully",
    WISHLISTITEM_UPDATE_SUCCESS: "Wishlist item has updated successfully",

    //PERMISSION
    PERMISSION_CREATE_SUCCESS: "Permission has created successfully",
    PERMISSION_UPDATE_SUCCESS: "Permission has updated successfully",
    PERMISSION_DELETE_SUCCESS: "Permission has deleted successfully",
    INVALID_PERMISSION_REQUEST: "Invalid Permission Request",

    //GROUP-PERMISSION
    GROUP_PERMISSION_UPDATE_SUCCESS: "Group Permission has been Updated successfully",
    GROUP_MEMBER_CREATE_SUCCESS: "Member Added to Group successfully",
    GROUP_MEMBER_UPDATED_SUCCESS: "Member Updated Scuessfully ",
    GROUP_MEMBER_DELETE_SUCCESS: "Member Deleted  successfully",

    // Offer Management
    OFFER_ALREADY_REGISTERED: "An offer is already already exist",
    OFFER_CREATE_SUCCESS: "Offer has created successfully",
    OFFER_INVALID_REQUEST: "Invalid Offer Request",
    OFFER_STATUS_UPDATE_SUCCESS: "Offer status has updated successfully",
    OFFER_UPDATE_SUCCESS: "Offer details has updated successfully",

    //    Branches
    BRANCH_CREATE_SUCCESS: "Branch Created Successfully",
    BRANCH_INVALID_REQUEST: "Branch not found",
    BRANCH_DETAILS_UPDATE: "Branch Details updated successfully",
    BRANCH_DELETE_SUCCESS: "Branch deleted successfully",

    // Area 
    AREAS_UPDATE_SUCCESS: "Area details has updated successfully",
    AREAS_ALREADY_EXIST: "An area is already already exist",
    AREAS_INVALID_REQUEST: "Invalid Area Request",
    AREAS_STATUS_UPDATE_SUCCESS: "An area status has been updated successfully",
    AREAS_DELETE_SUCCESS: "An area has been deleted successfully",
    AREAS_CREATE_SUCCESS: "An area has created successfully",

    // Top Stores
    ALREADY_EXIST: "A store is already exists",
    TOP_STORE_STATUS_UPDATE_SUCCESS: "A store status has been updated successfully",
    TOP_STORE_INVALID_REQUEST: "Invalid Top Store Request",
    TOP_STORE_DELETE_SUCCESS: "Store has deleted successfully",
    TOP_STORE_ADD_SUCCESS: "Store has added successfully",
    TOP_STORE_UPDATE_SUCCESS: "Store has been updated successfully",

    //    Product Variants
    PRODUCT_VARIANTS_INSERTED: "Product Variants inserted successfully",
    PRODUCT_VARIANTS_UPDATED: "Product Variants updated successfully",
    PRODUCT_VARIANT_INVALID_REQUEST: "Product Variant not found",
    PRODUCT_IMAGE_UPLOAD_SUCCESS: "Image uploaded successfully",

    //    Post
    INVALID_FILE_FORMAT: "File format is not valid",
    POST_CREATE_SUCCESS: "Post created successfully",
    POST_INVALID_REQUEST: "Post not found",
    POST_UPDATE_SUCCESS: "Post updated successfully",
    POST_DELETE_SUCCESS: "Post deleted successfully",
    POST_STATUS_CHANGED: "Post Status Changed",

    //    Reactions
    REACTION_CREATE_SUCCESS: "Reaction added successfully",
    REACTION_INVALID_REQUEST: "item not found",
    REACTION_UPDATE_SUCCESS: "Reaction updated successfully",
    REACTION_DELETE_SUCCESS: "Reaction deleted successfully",

    // Flower package managers
    PACKAGE_STATUS_SUCCESS: "Package status has updated successfully",

    // employer flower package
    PACKAGE_STATUS_SUCCESS: "Package status has updated successfully",

    // DELIVERY FEES
    DELIVERY_DETAILS_CREATE_SUCCESS: "Delivery fee create successfully",
    DELIVERY_ALREADY_REGISTERED: "Delivery fee already registered",
    DILEVERY_INVALID_REQUEST: "Invalid Delivery Request",

    //Group Item
    GROUPITEM_UPDATE_SUCCESS: "Group Ordering has updated successfully",
    GROUPITEM_ADD_SUCCESS: "Item Added for Group Ordering",
    GROUPITEM_REMOVE_SUCCESS: "Group Ordering item has removed successfully",
    GROUP_CLEAR_SUCCESS:"Group Ordering has cleared successfully", 
//    Followers
    FOLLOW_REQUEST_PENDING:"Request is pending",
    FOLLOW_REQUEST_ALREADY_APPROVED:"Request is already approved",
    FOLLOW_REQUEST_SENT:"Request is sent successfully",
    INVALID_FOLLOW_REQUEST:"invalid follow request",
    REQUEST_STATUS_CHANGE:"Request status changed successfully",

//    Friends
    FRIEND_REQUEST_PENDING:"Request is pending",
    FRIEND_REQUEST_ALREADY_APPROVED:"Request is already approved",
    FRIEND_REQUEST_SENT:"Request is sent successfully",
    INVALID_FRIEND_REQUEST:"invalid friend request",
    REQUEST_DELETE:"Request deleted",
    REQUEST_ACCEPT:"Request accepted",

//    Ratings
    INVALID_REVIEW_TYPE:"please enter valid review type",
    ADD_REVIEW_SUCCESS:"Review added successfully",
    INVALID_REVIEW_REQUEST:"Invalid review request",
    REVIEW_UPDATE_SUCCESS:"Review updated successfully",
    REVIEW_DELETE_SUCCESS:"Review deleted successfully",
};
