import { PcComponent } from './pc-component.model';

export interface PcComponentsWrapper {
  _embedded: { pcComponents: PcComponent[] };
}
