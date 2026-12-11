load("../../../utils/audit.js");

let programs = db.program.distinct('programId', {'config.programServiceConfig.programServices':{$exists:true}, status:{$ne:"deleted"}, dateCreated:{$lt:ISODate('2023-01-01')}});

let services = db.service.find({status:{$ne:"deleted"}});
while (services.hasNext()) {
    let service = services.next();

    let oldName = service.name;
    let newName;
    if (service.programLabels) {
        for (let programId in service.programLabels) {
            if (programs.indexOf(programId) > -1) {
                print("adfadfadsfa");
                throw("gah!")
            }
            newName = service.programLabels[programId].label;
        }
    }
    service.programLabels = {};
    service.name = newName;
    for (let programId of programs) {
        service.programLabels[programId] = {label: oldName};
    }

    db.service.replaceOne({_id: service._id}, service);
    audit(service, service.serviceId, 'au.org.ala.ecodata.Service', '<system>')
}