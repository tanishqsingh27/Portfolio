package com.tanishq.portfolio.service;

import com.tanishq.portfolio.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.util.Set;
import java.util.UUID;

@Service
public class FileStorageService {

    private static final Set<String> IMAGE_TYPES = Set.of(
            "image/jpeg", "image/jpg", "image/png", "image/webp"
    );
    private static final Set<String> IMAGE_EXTENSIONS = Set.of("jpg", "jpeg", "png", "webp");
    private static final long MAX_IMAGE_SIZE = 5 * 1024 * 1024;
    private static final long MAX_PDF_SIZE = 10 * 1024 * 1024;

    private final S3Client s3Client;

    @Value("${aws.bucket-name}")
    private String bucketName;

    @Value("${aws.region}")
    private String region;

    public FileStorageService(S3Client s3Client) {
        this.s3Client = s3Client;
    }

    public String uploadProjectImage(MultipartFile file) {
        validateImage(file);
        String key = "projects/" + UUID.randomUUID() + "-" + sanitizeFilename(file.getOriginalFilename());
        return uploadFile(file, key);
    }

    public String uploadResume(MultipartFile file) {
        validatePdf(file);
        String key = "resumes/" + UUID.randomUUID() + "-" + sanitizeFilename(file.getOriginalFilename());
        return uploadFile(file, key);
    }

    public void deleteFile(String fileUrl) {
        if (fileUrl == null || fileUrl.isBlank() || bucketName == null || bucketName.isBlank()) {
            return;
        }

        try {
            String key = extractKeyFromUrl(fileUrl);
            if (key != null) {
                s3Client.deleteObject(DeleteObjectRequest.builder()
                        .bucket(bucketName)
                        .key(key)
                        .build());
            }
        } catch (Exception ignored) {
            // Non-critical cleanup failure
        }
    }

    private String uploadFile(MultipartFile file, String key) {
        if (bucketName == null || bucketName.isBlank()) {
            throw new BadRequestException("AWS S3 bucket is not configured. Set AWS_BUCKET_NAME environment variable.");
        }

        try {
            PutObjectRequest request = PutObjectRequest.builder()
                    .bucket(bucketName)
                    .key(key)
                    .contentType(file.getContentType())
                    .build();

            s3Client.putObject(request, RequestBody.fromBytes(file.getBytes()));
            return String.format("https://%s.s3.%s.amazonaws.com/%s", bucketName, region, key);
        } catch (IOException e) {
            throw new BadRequestException("Image upload failed.");
        } catch (Exception e) {
            throw new BadRequestException("File upload failed. Check AWS credentials and bucket configuration.");
        }
    }

    private void validateImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select an image file to upload.");
        }
        if (file.getSize() > MAX_IMAGE_SIZE) {
            throw new BadRequestException("Image size must not exceed 5MB.");
        }

        String contentType = file.getContentType();
        if (contentType == null || !IMAGE_TYPES.contains(contentType.toLowerCase())) {
            throw new BadRequestException("Only JPG, JPEG, PNG, and WEBP images are allowed.");
        }

        String extension = getExtension(file.getOriginalFilename());
        if (extension == null || !IMAGE_EXTENSIONS.contains(extension)) {
            throw new BadRequestException("Only JPG, JPEG, PNG, and WEBP images are allowed.");
        }
    }

    private void validatePdf(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select a PDF file to upload.");
        }
        if (file.getSize() > MAX_PDF_SIZE) {
            throw new BadRequestException("Resume size must not exceed 10MB.");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.equalsIgnoreCase("application/pdf")) {
            throw new BadRequestException("Only PDF files are allowed for resume upload.");
        }

        String extension = getExtension(file.getOriginalFilename());
        if (extension == null || !extension.equals("pdf")) {
            throw new BadRequestException("Only PDF files are allowed for resume upload.");
        }
    }

    private String sanitizeFilename(String filename) {
        if (filename == null) {
            return "file";
        }
        return filename.replaceAll("[^a-zA-Z0-9._-]", "_");
    }

    private String getExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return null;
        }
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase();
    }

    private String extractKeyFromUrl(String fileUrl) {
        String marker = ".amazonaws.com/";
        int index = fileUrl.indexOf(marker);
        if (index == -1) {
            return null;
        }
        return fileUrl.substring(index + marker.length());
    }
}
