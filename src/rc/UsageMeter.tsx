import {ProgressBar} from '@astryxdesign/core/ProgressBar';

export interface UsageMeterProps {
  label: string;
  used: number;
  limit: number;
}

/** Plan usage. Says “full” at the limit; turns amber only past it. */
export function UsageMeter({label, used, limit}: UsageMeterProps) {
  const ratio = limit ? used / limit : 0;
  return (
    <ProgressBar
      label={label}
      value={used}
      max={limit}
      hasValueLabel
      formatValueLabel={(v, m) => (v >= m ? `${v} of ${m}, full` : `${v} of ${m}`)}
      variant={ratio > 1 ? 'warning' : 'accent'}
    />
  );
}
