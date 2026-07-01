package com.anhtruong.example05.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class MomoService {

    @Value("${momo.partnerCode}")
    private String partnerCode;

    @Value("${momo.accessKey}")
    private String accessKey;

    @Value("${momo.secretKey}")
    private String secretKey;

    @Value("${momo.redirectUrl}")
    private String redirectUrl;

    @Value("${momo.ipnUrl}")
    private String ipnUrl;

    @Value("${momo.endpoint}")
    private String endpoint;

    public String createPayment(Long orderId, Long amount) {
        RestTemplate restTemplate = new RestTemplate();

        Map<String, Object> body = new HashMap<>();
        body.put("partnerCode", partnerCode);
        body.put("accessKey", accessKey);
        body.put("secretKey", secretKey);
        body.put("orderId", String.valueOf(orderId));
        body.put("orderInfo", "Thanh toán đơn hàng #" + orderId);
        body.put("amount", amount.toString());
        body.put("redirectUrl", redirectUrl);
        body.put("ipnUrl", ipnUrl);
        body.put("requestType", "captureWallet");
        body.put("requestId", String.valueOf(System.currentTimeMillis()));

        Map response = restTemplate.postForObject(endpoint, body, Map.class);
        return (String) response.get("payUrl");
    }
}
