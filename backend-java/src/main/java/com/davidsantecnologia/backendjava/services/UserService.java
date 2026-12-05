package com.davidsantecnologia.backendjava.services;

import com.davidsantecnologia.backendjava.dtos.UserRequestDTO;
import com.davidsantecnologia.backendjava.dtos.UserResponseDTO;
import com.davidsantecnologia.backendjava.entities.UserEntity;
import com.davidsantecnologia.backendjava.exceptions.DuplicateEmailException;
import com.davidsantecnologia.backendjava.exceptions.ResourceNotFoundException;
import com.davidsantecnologia.backendjava.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private void checkEmailUniqueness(String email) {
        userRepository.findByEmail(email).ifPresent(existingUser -> {
            throw new DuplicateEmailException("O email '" + email + "' já está sendo usado em outro cadastro.");
        });
    }

    public UserResponseDTO create(UserRequestDTO userRequestDTO) {
        checkEmailUniqueness(userRequestDTO.email());

        UserEntity userEntity = new UserEntity();
        userEntity.setName(userRequestDTO.name());
        userEntity.setEmail(userRequestDTO.email());
        userEntity.setPassword(passwordEncoder.encode(userRequestDTO.password()));

        return toResponse(userRepository.save(userEntity));
    }

    public List<UserResponseDTO> findAll() {
        return userRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public UserResponseDTO findOne(String id) {
        UserEntity userEntity = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário com ID " + id + " não encontrado"));
        return toResponse(userEntity);
    }

    public UserResponseDTO findByEmail(String email) {
        UserEntity userEntity = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Email não encontrado: " + email));
        return toResponse(userEntity);
    }

    public UserResponseDTO update(UserRequestDTO userRequestDTO, String id) {
        UserEntity userToUpdate = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário com ID " + id + " não encontrado"));

        if (!userToUpdate.getEmail().equals(userRequestDTO.email())) {
            checkEmailUniqueness(userRequestDTO.email());
        }

        userToUpdate.setName(userRequestDTO.name());
        userToUpdate.setEmail(userRequestDTO.email());

        if (userRequestDTO.password() != null && !userRequestDTO.password().isBlank()) {
            userToUpdate.setPassword(passwordEncoder.encode(userRequestDTO.password()));
        }

        return toResponse(userRepository.save(userToUpdate));
    }

    public void remove(String id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usuário com ID " + id + " não encontrado");
        }
        userRepository.deleteById(id);
    }

    public void removeByEmail(String email) {
        if (userRepository.findByEmail(email).isEmpty()) {
            throw new ResourceNotFoundException("Email não encontrado: " + email);
        }
        userRepository.removeByEmail(email);
    }

    private UserResponseDTO toResponse(UserEntity userEntity) {
        return new UserResponseDTO(userEntity.getId(), userEntity.getName(), userEntity.getEmail());
    }
}

