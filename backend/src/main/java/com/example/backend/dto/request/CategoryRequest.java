package com.example.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

/**
 * カテゴリの登録・更新に使用するリクエストDTO。
 */
@Getter
@Setter

public class CategoryRequest {

  @NotBlank
  @Size(max=20)
  private String name;

  @NotBlank
  private String colorCode;
}
