import {useEffect, useMemo, useRef} from 'react';
import ApexCharts, {type ApexOptions} from 'apexcharts';

interface ApexChartBoxProps {
  options: ApexOptions;
  height: number | string;
}

export function ApexChartBox({options, height}: ApexChartBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<ApexCharts | null>(null);
  const chartTypeRef = useRef<string | undefined>(undefined);

  const mergedOptions = useMemo<ApexOptions>(() => {
    const numericHeight =
      typeof height === 'number' && Number.isFinite(height) ? Math.max(48, Math.round(height)) : height;
    return {
      ...options,
      chart: {
        background: 'transparent',
        toolbar: {show: false},
        sparkline: options.chart?.sparkline,
        parentHeightOffset: 0,
        ...(options.chart || {}),
        height: numericHeight,
        animations: {enabled: false},
      },
      tooltip: {
        theme: 'dark',
        ...(options.tooltip || {}),
      },
    };
  }, [options, height]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const nextType = mergedOptions.chart?.type;
    if (chartRef.current && chartTypeRef.current === nextType) {
      void chartRef.current.updateOptions(mergedOptions, false, false, false);
      return;
    }

    if (chartRef.current) {
      try {
        chartRef.current.destroy();
      } catch {
        // ignore cleanup errors
      }
      chartRef.current = null;
    }

    const instance = new ApexCharts(el, mergedOptions);
    chartRef.current = instance;
    chartTypeRef.current = nextType;
    void instance.render();
  }, [mergedOptions]);

  useEffect(() => {
    return () => {
      if (chartRef.current) {
        try {
          chartRef.current.destroy();
        } catch {
          // ignore cleanup errors
        }
        chartRef.current = null;
        chartTypeRef.current = undefined;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{height: typeof height === 'number' ? `${height}px` : height}}
    />
  );
}
