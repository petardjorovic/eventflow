import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { EventsServiceService } from './events-service.service';
import { CreateEventDto, UpdateEventDto } from '@app/common';
import { Event, type Role } from '@app/database';

@Controller()
export class EventsServiceController {
  constructor(private readonly eventsServiceService: EventsServiceService) {}

  @Get()
  findAll(): Promise<Event[]> {
    return this.eventsServiceService.findAll();
  }

  @Get('my-events')
  findMyEvents(@Headers('x-user-id') userId: string): Promise<Event[]> {
    return this.eventsServiceService.findMyEvents(userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Event> {
    return this.eventsServiceService.finOne(id);
  }

  @Post()
  create(
    @Body() createEventDto: CreateEventDto,
    @Headers('x-user-id') userId: string,
  ): Promise<Event> {
    return this.eventsServiceService.create(createEventDto, userId);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') userRole: Role,
    @Body() updateEventDto: UpdateEventDto,
  ): Promise<Event> {
    return this.eventsServiceService.updateOne(
      id,
      updateEventDto,
      userId,
      userRole,
    );
  }

  @Post('/:id/publish')
  publish(
    @Param('id', ParseUUIDPipe) id: string,
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') userRole: Role,
  ) {
    return this.eventsServiceService.publish(id, userId, userRole);
  }

  @Post('/:id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') userRole: Role,
  ) {
    return this.eventsServiceService.cancel(id, userId, userRole);
  }
}
