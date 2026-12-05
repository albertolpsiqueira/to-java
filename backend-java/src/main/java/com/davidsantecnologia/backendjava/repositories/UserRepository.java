package com.davidsantecnologia.backendjava.repositories;


import com.davidsantecnologia.backendjava.entities.UserEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<UserEntity, String> {

    Optional<UserEntity> findByEmail(String email);

    @Transactional
    void removeByEmail(String email);

}
