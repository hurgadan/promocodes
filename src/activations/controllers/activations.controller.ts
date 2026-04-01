import { Body, Controller, Post } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";

import { transformToDto } from "../../_common/utils/transform-to-dto";
import { ActivationResponseDto } from "../dto/activation-response.dto";
import { CreateActivationDto } from "../dto/create-activation.dto";
import { ActivationsService } from "../services/activations.service";

@ApiTags("Activations")
@Controller("activations")
export class ActivationsController {
  constructor(private readonly activationsService: ActivationsService) {}

  @Post()
  @ApiOperation({ summary: "Activate a promocode" })
  @ApiConflictResponse({
    description: "This email has already activated this promocode",
  })
  @ApiBadRequestResponse({
    description: "Activation limit reached or promocode expired",
  })
  @ApiNotFoundResponse({ description: "Promocode not found" })
  async activate(
    @Body() dto: CreateActivationDto,
  ): Promise<ActivationResponseDto> {
    const activation = await this.activationsService.activate(dto);
    return transformToDto(ActivationResponseDto, activation);
  }
}
