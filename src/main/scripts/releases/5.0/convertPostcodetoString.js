load('../../utils/audit.js');
var adminUserId = "<system>";

var invalidPostcodes = db.organisation.aggregate([
    {$match: {postcode: {$type: "number"}}},
    {$match: {$expr: {$or: [
        {$lt: ["$postcode", 0]},
        {$gt: ["$postcode", 9999]},
        {$ne: ["$postcode", {$trunc: "$postcode"}]}
    ]}}},
    {$project: {organisationId: 1, postcode: 1}}
]).toArray();

if (invalidPostcodes.length > 0) {
    printjson(invalidPostcodes);
    throw new Error("Invalid numeric postcodes found; no organisations have been updated.");
}
let before = db.organisation.distinct('postcode');

var organisations = db.organisation.find({postcode: {$type: "number"}});
while (organisations.hasNext()) {
    var organisation = organisations.next();
    var originalPostcode = organisation.postcode;
    organisation.postcode = String(Number(originalPostcode)).padStart(4, "0");
    organisation.lastUpdated = ISODate();

    var result = db.organisation.updateOne(
        {_id: organisation._id, postcode: originalPostcode},
        {$set: {postcode: organisation.postcode, lastUpdated: organisation.lastUpdated}}
    );
    if (!result.acknowledged || result.modifiedCount !== 1) {
        throw new Error("Postcode update failed for organisation " + organisation.organisationId);
    }
    print("Updated organisation " + organisation.organisationId + " postcode from " + originalPostcode + " to " + organisation.postcode);
    audit(organisation, organisation.organisationId, 'au.org.ala.ecodata.Organisation', adminUserId);
}


print(before);
print(db.organisation.distinct('postcode'));