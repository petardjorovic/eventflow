import { CreateEventDto, SERVICES_PORTS, UpdateEventDto } from '@app/common';
import { HttpService } from '@nestjs/axios';
import { HttpException, Injectable } from '@nestjs/common';
import { AxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class EventsService {
  private readonly eventsServiceUrl = `http://localhost:${SERVICES_PORTS.EVENTS_SERVICE}`;

  constructor(private readonly httpService: HttpService) {}

  async findAll() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(this.eventsServiceUrl),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findMyEvents(userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.eventsServiceUrl}/my-events`, {
          headers: { 'x-user-id': userId },
        }),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findOne(id: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.eventsServiceUrl}/${id}`),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async create(data: CreateEventDto, userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(this.eventsServiceUrl, data, {
          headers: { 'x-user-id': userId },
        }),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async update(
    id: string,
    userId: string,
    userRole: string,
    data: UpdateEventDto,
  ) {
    try {
      const response = await firstValueFrom(
        this.httpService.patch(`${this.eventsServiceUrl}/${id}`, data, {
          headers: { 'x-user-id': userId, 'x-user-role': userRole },
        }),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async publish(id: string, userId: string, userRole: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.eventsServiceUrl}/${id}/publish`,
          {},
          {
            headers: { 'x-user-id': userId, 'x-user-role': userRole },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async cancel(id: string, userId: string, userRole: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.eventsServiceUrl}/${id}/cancel`,
          {},
          {
            headers: { 'x-user-id': userId, 'x-user-role': userRole },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: unknown): never {
    if (error instanceof AxiosError && error.response) {
      throw new HttpException(error.response.data, error.response.status);
    }

    throw new HttpException('Something went wrong', 503);
  }
}
