load('../../../utils/uuid.js');
load('../../../utils/audit.js');
load('../../../utils/program.js');
var userId = '';

const serviceFormName = "NHT Output Report";
const annualReportFormName = "NHT Annual Report";
const outcomes1ReportFormName = "NHT Outcomes 1 Report";
const outcomes2ReportFormName = "NHT Outcomes 2 Report";


//Create the parent program
let programName = "Saving Native Species";
var parent = createOrFindProgram(programName);
    var subprograms = ["Phase 2 - Threat Innovation - Procurements - RDP",
"Phase 2 - Threat Innovation - Procurements - non-RDP"]

var programsToCopy = ["Phase 2 - Priority Species - Procurements - RDP", "Phase 2 - Priority Species - Procurements - non-RDP"]

for (let i=0; i < subprograms.length; i++) {
    let subprogram = subprograms[i];
    let programToCopy = programsToCopy[i];
    createOrFindProgram(subprogram, parent._id, programToCopy);
}

let outcome2 = {
    "priorities": [
        {
            "category": "Threatened Ecological Communities",
        },
        {
            "category": "Priority Places"
        }

    ],
    "targeted": true,
    "shortDescription": "Threatened Ecological Communities",
    "category": "Threatened Ecological Communities",
    "outcome": "1.  Species and Landscapes (Long term): Threatened Ecological Communities (TECs) and priority places - The condition of targeted EPBC Act listed Threatened Ecological Communities and identified priority places under the Threatened Species Action Plan 2022-2032 is improved"
};

let priorityPlaces = [
    {
        "category": "Priority Places",
        "priority": "Australian Alps – NSW/ACT/VIC"
    },
    {
        "category": "Priority Places",
        "priority": "Brigalow Country – QLD"
    },
    {
        "category": "Priority Places",
        "priority": "Bruny Island – TAS"
    },
    {
        "category": "Priority Places",
        "priority": "Christmas Island – External Territory"
    },
    {
        "category": "Priority Places",
        "priority": "Eastern Forests of Far North Queensland – QLD"
    },
    {
        "category": "Priority Places",
        "priority": "Fitz-Stirlings – WA"
    },
    {
        "category": "Priority Places",
        "priority": "French Island – VIC"
    },
    {
        "category": "Priority Places",
        "priority": "Giant Kelp Ecological Community – TAS"
    },
    {
        "category": "Priority Places",
        "priority": "Greater Blue Mountains – NSW"
    },
    {
        "category": "Priority Places",
        "priority": "Kakadu & West Arnhem – NT"
    },
    {
        "category": "Priority Places",
        "priority": "Kangaroo Island – SA"
    },
    {
        "category": "Priority Places",
        "priority": "MacDonnell Ranges – NT"
    },
    {
        "category": "Priority Places",
        "priority": "Mallee Birds Ecological Community – VIC/SA/NSW"
    },
    {
        "category": "Priority Places",
        "priority": "Midlands region of central Tasmanian – TAS"
    },
    {
        "category": "Priority Places",
        "priority": "Norfolk Island – External Territory"
    },
    {
        "category": "Priority Places",
        "priority": "Raine Island – Queensland"
    },
    {
        "category": "Priority Places",
        "priority": "Remnant WA Wheatbelt Woodlands – WA"
    },
    {
        "category": "Priority Places",
        "priority": "South East Coastal Ranges – NSW/VIC"
    },
    {
        "category": "Priority Places",
        "priority": "Southern Plains, including the Western Victorian volcanic plain and karst springs – VIC/SA"
    },
    {
        "category": "Priority Places",
        "priority": "Yampi Sounds and surrounds – WA"
    }
]


subprograms.forEach(function (subprogram){
    var program = db.program.find({name: subprogram});
    while(program.hasNext()){
        var p = program.next();
        print("sub program ID: " + p.programId)
        // Add outcome 2 at position 1 in the p.outcomes array
        var outcomes = p.outcomes || [];
        outcomes.splice(1, 0, outcome2);

        p.outcomes = outcomes;
        p.startDate = ISODate("2026-07-01T13:00:00Z");
        p.endDate = ISODate("2028-06-30T13:00:00Z");
        p.priorities.push(...priorityPlaces);
        db.program.replaceOne({programId:p.programId}, p);
    }
});

