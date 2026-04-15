import {Status} from './status';

export class Petition {
  constructor(
    public id: string,
    public status: Status,
    public title: string,
    public description: string,
    public organizationId: string,
    public organizationName: string,
    public dueDate: Date,
    public supportersCount: number,
    public neededSupportersCount: number,
    public tag: string
  ) {}
}
