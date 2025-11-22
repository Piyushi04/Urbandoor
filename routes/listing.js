const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const{isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../controller/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage});


router.route("/")
.get( wrapAsync( listingController.index))
  .post(
  isLoggedIn,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync( listingController.createListing));

//New Route
router.get("/new", isLoggedIn,listingController.renderNewForm);

  router.route("/:id")
.get(
  wrapAsync(listingController.showListing))
  .put( 
  isLoggedIn,
  isOwner,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(listingController.updateListing))
.delete( 
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.destroyListing));

  //Index Route

//Show Route

//Create Route

    // if (!req.body.listing) {
    //   throw new ExpressError{400,"Send valid data for listing"};
    // }
    // let result = listingSchema.validate(req.body);
    // console.log(result);
    // if (result.error) {
    //   throw new ExpressError(400, result.error);
    // }

  // if(!newListing.title) {
  //   throw new ExpressError(400, "Title is missing!");
  // }
  // if(!newListing.description) {
  //   throw new ExpressError(400, "Description is missing!");
  // }
  // if(!newListing.location) {
  //   throw new ExpressError(400, "location is missing!");
  // }

//Edit Route
router.get("/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync( listingController.renderEditForm));

//Update Route

//Delete Route

module.exports = router;