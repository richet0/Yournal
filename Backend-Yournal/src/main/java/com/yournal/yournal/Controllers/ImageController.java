package com.yournal.yournal.Controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.yournal.yournal.S3Config.S3Service;

import lombok.RequiredArgsConstructor;

import java.io.IOException;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;



@RestController
@RequestMapping ("/image") 
@RequiredArgsConstructor 
public class ImageController {


    private final S3Service s3Service;

    @PostMapping("/save")
    public ResponseEntity<String> saveImage(@RequestParam("image") MultipartFile image) throws IOException{
        String imageUrl = s3Service.uploadImage(image);
        return ResponseEntity.ok(imageUrl);
    }
    


}
