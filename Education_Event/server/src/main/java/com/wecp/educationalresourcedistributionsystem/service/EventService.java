package com.wecp.educationalresourcedistributionsystem.service;

import com.wecp.educationalresourcedistributionsystem.entity.Event;
import com.wecp.educationalresourcedistributionsystem.entity.Resource;
import com.wecp.educationalresourcedistributionsystem.repository.EventRepository;
import com.wecp.educationalresourcedistributionsystem.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;
import java.util.List;
import java.util.Optional;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;
    @Autowired
    private ResourceRepository resourceRepository;

    public Event createEvent(Event event){
        return eventRepository.save(event);
    }

    public List<Event> getAllEvents(){
        return eventRepository.findAll();
    }

//     public Event updateEvent(Long eventId, Event updateEvent){
//     Optional<Event> optionalEvent = eventRepository.findById(eventId);
    
//     if(optionalEvent.isPresent()){
//         Event existingEvent = optionalEvent.get();
//         existingEvent.setName(updateEvent.getName());
//         existingEvent.setDescription(updateEvent.getDescription());
//         existingEvent.setMaterials(updateEvent.getMaterials());
        
//         return eventRepository.save(existingEvent);
//     } else {
//         throw new EntityNotFoundException("Event not found");
//     }
// }

    public Event allocateResourceToEvent(Long eventId, Long resourceId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EntityNotFoundException("Event not found"));
        Resource resource = resourceRepository.findById(resourceId)
                .orElseThrow(() -> new EntityNotFoundException("Resource not found"));

        resource.setEvent(event);
        resourceRepository.save(resource);

        event.getResourceAllocations().add(resource);
        return eventRepository.save(event);
    }

    public Event updateMaterials(Long eventId, String materials) {
        Event event = eventRepository.findById(eventId)
            .orElseThrow(() -> new RuntimeException("Event not found"));
        event.setMaterials(materials);
        return eventRepository.save(event);
    }

    public Event updateEvent(Long eventId, Event updatedEvent) {
    Event existingEvent = eventRepository.findById(eventId)
        .orElseThrow(() -> new RuntimeException("Event not found"));

    // You can update specific fields, or use BeanUtils if preferred
    existingEvent.setName(updatedEvent.getName());
    existingEvent.setDescription(updatedEvent.getDescription());
    existingEvent.setMaterials(updatedEvent.getMaterials());

    return eventRepository.save(existingEvent);
}

    
}