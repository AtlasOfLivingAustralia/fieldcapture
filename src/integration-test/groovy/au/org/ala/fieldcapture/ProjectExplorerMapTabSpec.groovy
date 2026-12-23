package au.org.ala.fieldcapture

import pages.AdminTools
import pages.ProjectExplorer

class ProjectExplorerMapTabSpec extends StubbedCasSpec {

    void setup(){
        useDataSet("dataset_project_sites")
    }

    // Temporarily ignoring this test as it seems that google maps is not loading
    void "The project explorer displays a list of projects"() {

        setup:"Reindex to ensure the project explorer will have predictable data"
        loginAsAlaAdmin(browser)
        to AdminTools
        reindex()
        logout(browser)
        loginAsUser('1', browser)

        when:
        to ProjectExplorer
        waitForIndexing()

        then: "The downloads accordion is not visible to unauthenticated users"
        downloadsToggle.empty == true

        when: "open the map section"
        if(map.displayed == false) {
            mapToggle.click()
            waitFor {
                map.displayed
            }
        }

        then:
        waitFor { map.displayed == true }

        and:
        waitFor 30, {
            $('#mapView .leaflet-google-mutant img').size() >  1
        }


    }

}
