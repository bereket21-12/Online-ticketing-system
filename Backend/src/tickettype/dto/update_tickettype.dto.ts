import { PartialType } from '@nestjs/swagger';
import { CreateTicketTypeDto } from './create_tickettype.dto';

export class UpdateTicketTypeDto extends PartialType(CreateTicketTypeDto) {}
