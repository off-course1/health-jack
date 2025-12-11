import { Pilar, Vote } from '@health-jack/types';

type summaryProps = { [key in Pilar]?: [{ topic: string; finalGrade: Vote }] };
