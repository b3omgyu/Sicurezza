pipeline {
    agent {
        docker {
            image 'node:18-alpine'      // Usa un'immagine Docker con Node
            args '-u root:root'
        }
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('SAST - Snyk') {
            steps {
                withCredentials([string(credentialsId: 'snyk-token', variable: 'SNYK_TOKEN')]) {
                    sh '''
                      npm install -g snyk
                      snyk auth $SNYK_TOKEN
                      snyk test || true
                    '''
                }
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build/package') {
            steps {
                sh 'tar czf app.tar.gz *'
            }
        }
    }
}
