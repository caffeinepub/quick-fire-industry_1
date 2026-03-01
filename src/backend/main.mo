import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

actor {
  // Data Types
  type ContactSubmission = {
    name : Text;
    email : Text;
    company : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type CompanyInfo = {
    address : Text;
    phone : Text;
    email : Text;
  };

  // Persistent State
  var companyInfo : ?CompanyInfo = null;
  var pageVisitCount = 0;
  var contactSubmissions : [ContactSubmission] = [];

  // Contact Form Submission
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, company : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      company;
      message;
      timestamp = Time.now();
    };

    contactSubmissions := contactSubmissions.concat([submission]);
  };

  // Get All Contact Submissions (admin only)
  public query ({ caller }) func getAllContactSubmissions(adminPassword : Text) : async [ContactSubmission] {
    if (adminPassword != "QFSPassword123!") {
      Runtime.trap("Unauthorized access. Incorrect password");
    };
    contactSubmissions;
  };

  // Company Info Management (admin only)
  public shared ({ caller }) func updateCompanyInfo(adminPassword : Text, address : Text, phone : Text, email : Text) : async () {
    if (adminPassword != "QFSPassword123!") {
      Runtime.trap("Unauthorized access. Incorrect password");
    };

    companyInfo := ?{
      address;
      phone;
      email;
    };
  };

  public query ({ caller }) func getCompanyInfo() : async CompanyInfo {
    switch (companyInfo) {
      case (null) { Runtime.trap("Company information not set") };
      case (?info) { info };
    };
  };

  // Page Visit Tracking
  public shared ({ caller }) func recordPageVisit() : async () {
    pageVisitCount += 1;
  };

  public query ({ caller }) func getPageVisitCount() : async Nat {
    pageVisitCount;
  };
};
