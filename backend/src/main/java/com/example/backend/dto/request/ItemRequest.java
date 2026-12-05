package com.example.backend.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

/**
 * 商品の登録・更新に使用するリクエストDTO。
 */
@Getter
@Setter

public class ItemRequest {

  @NotBlank
  @Size(max = 50)
  private String name;

  @NotNull
  private Long categoryId;

  @NotNull
  @Min(0)
  private Integer currentStock;

  @NotNull
  private Boolean alertEnabled;

  @NotNull
  @Min(0)
  private Integer minStock;

  private Integer sortOrder;
}
