library identifier: 'jenkins@shared-lib', retriever: modernSCM(github(apiUri: 'https://github.com/api/v3',  credentialsId: '', repoOwner: 'offcourse1', repository: 'jenkins'))

print "Starting pipeline"

if (env.CHANGE_ID == null) {
    print "Starting simple pipeline"
    jsPipelineDelivery {
        releaseType = "plain"
    }
}
