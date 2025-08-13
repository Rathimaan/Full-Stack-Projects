package com.wecp.educationalresourcedistributionsystem.controller;
import com.wecp.educationalresourcedistributionsystem.entity.EventRegistration;
import com.wecp.educationalresourcedistributionsystem.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping ("/api/student")
public class StudentController {

    @Autowired RegistrationService registrationService;

    @PostMapping("/register/{eventId}")
    public ResponseEntity<EventRegistration> registerForEvent(@PathVariable Long eventId, @RequestBody EventRegistration registration) {
        // register in an event and return the registration details with status code 201 (CREATED)
        EventRegistration registeredEvent = registrationService.registerForEvent(eventId, registration);
        return ResponseEntity.status(201).body(registeredEvent);  // Return status code 201 (CEREATED)
    }

    @GetMapping("registration-status/{studentId}")
    public ResponseEntity<List<EventRegistration>> viewRegistrationStatus(@PathVariable Long studentId) {
        // return the list of events registered by the student with status code 200 (OK)
        List<EventRegistration> registrationStatus = registrationService.getRegistrationStatus(studentId);
        return ResponseEntity.ok(registrationStatus);  // Return status code 200 (OK)
    }


}


