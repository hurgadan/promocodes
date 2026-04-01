import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from "@nestjs/common";
import {
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";

import { transformToDto } from "../../_common/utils/transform-to-dto";
import { CreatePromocodeDto } from "../dto/create-promocode.dto";
import { PaginationQueryDto } from "../dto/pagination-query.dto";
import { PromocodeResponseDto } from "../dto/promocode-response.dto";
import { PromocodesListResponseDto } from "../dto/promocodes-list-response.dto";
import { PromocodesService } from "../services/promocodes.service";

@ApiTags("Promocodes")
@Controller("promocodes")
export class PromocodesController {
  constructor(private readonly promocodesService: PromocodesService) {}

  @Post()
  @ApiOperation({ summary: "Create a promocode" })
  @ApiConflictResponse({
    description: "Promocode with this code already exists",
  })
  async create(@Body() dto: CreatePromocodeDto): Promise<PromocodeResponseDto> {
    const promocode = await this.promocodesService.create(dto);
    return transformToDto(PromocodeResponseDto, promocode);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get promocode by ID" })
  @ApiNotFoundResponse({ description: "Promocode not found" })
  async findById(
    @Param("id", ParseUUIDPipe) id: string,
  ): Promise<PromocodeResponseDto> {
    const promocode = await this.promocodesService.findById(id);
    return transformToDto(PromocodeResponseDto, promocode);
  }

  @Get()
  @ApiOperation({ summary: "Get paginated list of promocodes" })
  async findAll(
    @Query() query: PaginationQueryDto,
  ): Promise<PromocodesListResponseDto> {
    const [items, total] = await this.promocodesService.findAll(
      query.page,
      query.limit,
    );
    return transformToDto(PromocodesListResponseDto, {
      items: items.map((p) => transformToDto(PromocodeResponseDto, p)),
      total,
      page: query.page,
      limit: query.limit,
    });
  }
}
