var app = angular.module("techFestApp", []);

app.controller("dashboardController", function ($scope) {

    

    $scope.eventName = "TechFest 2026";
    $scope.organizer = "University Administration";
    $scope.organizerColor = "black";
    $scope.participantCount = 2;
    $scope.eventDate = new Date();
    $scope.registrationFee = 50;


    $scope.participants = [

        {
            name: "Alice",
            email: "alice@student.edu",
            phone: "9876543210"
        },

        {
            name: "Bob",
            email: "bob@student.edu",
            phone: "9123456789"
        }

    ];

  
    $scope.categories = [

        "AI",
        "Web Development",
        "Cyber Security",
        "Cloud Computing",
        "Robotics",
        "IoT"

    ];

    $scope.selectedCategory = "AI";

   

    $scope.newParticipant = {

        name: "",
        email: "",
        phone: ""

    };

   

    $scope.registerParticipant = function () {

        if ($scope.registrationForm.$valid) {

            $scope.participants.push({

                name: $scope.newParticipant.name,

                email: $scope.newParticipant.email,

                phone: $scope.newParticipant.phone

            });

           

            $scope.participantCount = $scope.participants.length;

            

            $scope.newParticipant = {

                name: "",
                email: "",
                phone: ""

            };

          
            $scope.registrationForm.$setPristine();
            $scope.registrationForm.$setUntouched();

            alert("Participant Registered Successfully!");

        }

    };

});