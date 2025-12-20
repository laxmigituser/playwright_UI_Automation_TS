pipeline {
    agent any

    // Define triggers if needed - 9 AM every weekday
    // triggers {
    //     cron('TZ=Asia/Kolkata\n0 9 * * 1-5')
    // }

    tools {
        nodejs 'Nodejs'   // Name configured in Jenkins → Global Tool Configuration
    }

    environment {
        EMAIL_RECIPIENTS = 'laxminarayansamantaray2000@gmail.com,subhashreesamantaray1996@gmail.com'
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }

    post {

        always {
            // Publish Playwright HTML report
            publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])
        }

        success {
            emailext(
                to: "${EMAIL_RECIPIENTS}",
                subject: "BUILD SUCCESS : ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                mimeType: 'text/html',
                body: """
                <p>Hi Team,</p>

                <p>The Playwright automation build has <b>SUCCESSFULLY completed</b>. ✅</p>

                <p>
                <b>Job:</b> ${env.JOB_NAME}<br/>
                <b>Build Number:</b> ${env.BUILD_NUMBER}<br/>
                <b>Build URL:</b> <a href="${env.BUILD_URL}">${env.BUILD_URL}</a>
                </p>

                <p>
                👉 <a href="${env.BUILD_URL}Playwright_20HTML_20Report/">
                Click here to view Playwright HTML Report
                </a>
                </p>

                <p>Regards,<br/>Jenkins CI</p>
                """
            )
        }

        failure {
            emailext(
                to: "${EMAIL_RECIPIENTS}",
                subject: "BUILD FAILURE : ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                mimeType: 'text/html',
                body: """
                <p>Hi Team,</p>

                <p>The Playwright automation build has <b>FAILED</b>. ❌</p>

                <p>
                <b>Job:</b> ${env.JOB_NAME}<br/>
                <b>Build Number:</b> ${env.BUILD_NUMBER}<br/>
                <b>Build URL:</b> <a href="${env.BUILD_URL}">${env.BUILD_URL}</a>
                </p>

                <p>
                👉 <a href="${env.BUILD_URL}Playwright_20HTML_20Report/">
                Click here to view Playwright HTML Report
                </a>
                </p>

                <p>Please review failed tests and logs.</p>

                <p>Regards,<br/>Jenkins CI</p>
                """
            )
        }
    }
}
