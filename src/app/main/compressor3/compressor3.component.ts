import { Component, OnInit, ViewChild } from '@angular/core';
import {
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexLegend,
  ApexAxisChartSeries,
  ApexGrid,
  ApexYAxis,
  ApexTitleSubtitle,
  ApexStroke,
  ApexXAxis,
  ApexNonAxisChartSeries,
  ApexFill,
} from 'ng-apexcharts';
import { Subscription } from 'rxjs';
import { SseService } from 'src/app/service/sse.servece';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  legend: ApexLegend;
  colors: string[];
  xaxis?: any;
};

export type ChartROptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  plotOptions: ApexPlotOptions;
  fill: ApexFill;
};

@Component({
  selector: 'app-compressor3',
  templateUrl: './compressor3.component.html',
  styleUrls: ['./compressor3.component.scss'],
})
export class Compressor3Component implements OnInit {
  @ViewChild('chart1') chart1!: ChartComponent;
  @ViewChild('chart2') chart2!: ChartComponent;
  @ViewChild('chart3') chart3!: ChartComponent;
  @ViewChild('chart4') chart4!: ChartComponent;
  @ViewChild('chart5') chart5!: ChartComponent;
  @ViewChild('chart6') chart6!: ChartComponent;
  @ViewChild('chart7') chart7!: ChartComponent;
  @ViewChild('chart8') chart8!: ChartComponent;
  @ViewChild('chart9') chart9!: ChartComponent;
  @ViewChild('chart10') chart10!: ChartComponent;
  @ViewChild('chart11') chart11!: ChartComponent;
  @ViewChild('chart12') chart12!: ChartComponent;

  activeSection: string = 'section1';
  public chartOptions1: ChartOptions;
  public chartOptions2: ChartOptions;
  public chartOptions3: ChartOptions;
  public chartOptions4: ChartOptions;
  public chartOptions5: ChartOptions;
  public chartOptions6: ChartOptions;
  public chartOptions7: ChartOptions;
  public chartOptions8: ChartOptions;

  // public chartROptions1: ChartOptions;
  public chartROptions1: ChartROptions;
  public chartROptions2: ChartROptions;
  public chartROptions3: ChartROptions;
  public chartROptions4: ChartROptions;

  setActiveSection(section: string): void {
    this.activeSection = section;
  }

  isActive(section: string): boolean {
    return this.activeSection === section;
  }
  private sseSub?: Subscription;
  com3: any;
  isStopped: boolean = false;
  constructor(private sseService: SseService) {
    const baseChartOptions = {
      chart: {
        height: 84,
        // width: 300,
        type: 'bar',
        toolbar: {
          show: true,
          tools: {
            download: false,
            selection: true,
            zoom: true,
            zoomin: true,
            zoomout: true,
            pan: true,
            reset: true,
          },
        },
        animations: { enabled: false, dynamicAnimation: { enabled: false } },
      } as ApexChart,
      plotOptions: {
        bar: {
          horizontal: true,
          dataLabels: {
            position: 'top',
            hideOverflowingLabels: false
          }
        },
      },
      colors: ['#208705'],
      dataLabels: {
        enabled: true,
        style: {
          colors: ['#000']
        },
        formatter: function (val: any, opts: any) {
          const goals =
            opts.w.config.series[opts.seriesIndex].data[opts.dataPointIndex]
              .goals;

          if (goals && goals.length) {
            return `${val} / ${goals[0].value}`;
          }
          return val;
        },
      },
      legend: {
        show: false,
        position: 'right',
        showForSingleSeries: true,
        // customLegendItems: ['Current', 'Limit'],
        // markers: {
        //   fillColors: ['#208705', '#775DD0'],
        // },
      } as ApexLegend,
    };

    this.chartOptions1 = {
      ...baseChartOptions,
      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Current Amp',
              y: 124,
              goals: [
                {
                  name: 'Expected',
                  value: 60,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };
    this.chartOptions2 = {
      ...baseChartOptions,
      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Current Amp',
              y: 200,
              goals: [
                {
                  name: 'Expected',
                  value: 60,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };
    this.chartOptions3 = {
      ...baseChartOptions,
      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Current Amp',
              y: 124,
              goals: [
                {
                  name: 'Expected',
                  value: 60,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };
    this.chartOptions4 = {
      ...baseChartOptions,
      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Current Amp',
              y: 124,
              goals: [
                {
                  name: 'Expected',
                  value: 60,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };
    this.chartOptions5 = {
      ...baseChartOptions,

      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Temp DegC',
              y: 124,
              goals: [
                {
                  name: 'Expected',
                  value: 300,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };
    this.chartOptions6 = {
      ...baseChartOptions,
      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Temp DegC',
              y: 200,
              goals: [
                {
                  name: 'Expected',
                  value: 100,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };
    this.chartOptions7 = {
      ...baseChartOptions,
      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Temp DegC',
              y: 124,
              goals: [
                {
                  name: 'Expected',
                  value: 100,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };
    this.chartOptions8 = {
      ...baseChartOptions,
      series: [
        {
          name: 'Actual',
          data: [
            {
              x: 'Temp DegC',
              y: 124,
              goals: [
                {
                  name: 'Expected',
                  value: 100,
                  strokeWidth: 5,
                  strokeColor: '#775DD0',
                },
              ],
            },
          ],
        },
      ],
    };

    const value1 = 0.14;
    const max1 = 100;
    const percent1 = (value1 / max1) * 100;

    this.chartROptions1 = {
      series: [percent1], // Apex needs % fill
      chart: {
        type: 'radialBar',
        offsetY: -20,
        animations: { enabled: false, dynamicAnimation: { enabled: false } },
        height: 200,
        // width: 300,
      },
      plotOptions: {
        radialBar: {
          startAngle: -90,
          endAngle: 90,
          track: {
            background: '#e7e7e7',
            strokeWidth: '97%',
            margin: 5,
            dropShadow: {
              enabled: true,
              top: 2,
              left: 0,
              opacity: 0.31,
              blur: 2,
            },
          },
          dataLabels: {
            name: {
              show: false,
            },
            value: {
              color: '#000000',
              offsetY: -2,
              fontSize: '18px',
              formatter: () => `${value1} / ${max1}`, // show absolute instead of %
            },
          },
        },
      },
      fill: {
        colors: [percent1 > 70 ? '#FF0000' : '#00B050'], // red if >70%, else green
      },
      labels: ['Average Results'],
    };

    const value2 = 0;
    const max2 = 1000;
    const percent2 = (value2 / max2) * 100;

    this.chartROptions2 = {
      series: [percent2], // Apex needs % fill
      chart: {
        type: 'radialBar',
        offsetY: -20,
        animations: { enabled: false, dynamicAnimation: { enabled: false } },
        height: 200,
        // width: 300,
      },
      plotOptions: {
        radialBar: {
          startAngle: -90,
          endAngle: 90,
          track: {
            background: '#e7e7e7',
            strokeWidth: '97%',
            margin: 5,
            dropShadow: {
              enabled: true,
              top: 2,
              left: 0,
              opacity: 0.31,
              blur: 2,
            },
          },
          dataLabels: {
            name: {
              show: false,
            },
            value: {
              color: '#000000',
              offsetY: -2,
              fontSize: '18px',
              formatter: () => `${value2} / ${max2}`, // show absolute instead of %
            },
          },
        },
      },
      fill: {
        colors: [percent2 > 70 ? '#FF0000' : '#00B050'], // red if >70%, else green
      },
      labels: ['Average Results'],
    };

    const value3 = 0;
    const max3 = 30000;
    const percent3 = (value3 / max3) * 100;
    this.chartROptions3 = {
      series: [percent3], // Apex needs % fill
      chart: {
        type: 'radialBar',
        offsetY: -20,
        animations: { enabled: false, dynamicAnimation: { enabled: false } },
        height: 200,
        // width: 300,
      },
      plotOptions: {
        radialBar: {
          startAngle: -90,
          endAngle: 90,
          track: {
            background: '#e7e7e7',
            strokeWidth: '97%',
            margin: 5,
            dropShadow: {
              enabled: true,
              top: 2,
              left: 0,
              opacity: 0.31,
              blur: 2,
            },
          },
          dataLabels: {
            name: {
              show: false,
            },
            value: {
              color: '#000000',
              offsetY: -2,
              fontSize: '18px',
              formatter: () => `${value3} / ${max3}`, // show absolute instead of %
            },
          },
        },
      },
      fill: {
        colors: [percent3 > 70 ? '#FF0000' : '#00B050'], // red if >70%, else green
      },
      labels: ['Average Results'],
    };

    const value = 10;
    const max = 100000;
    const percent = (value / max) * 100;

    this.chartROptions4 = {
      series: [percent], // Apex needs % fill
      chart: {
        type: 'radialBar',
        offsetY: -20,
        animations: { enabled: false, dynamicAnimation: { enabled: false } },
        height: 200,
        // width: 300,
      },
      plotOptions: {
        radialBar: {
          startAngle: -90,
          endAngle: 90,
          track: {
            background: '#e7e7e7',
            strokeWidth: '97%',
            margin: 5,
            dropShadow: {
              enabled: true,
              top: 2,
              left: 0,
              opacity: 0.31,
              blur: 2,
            },
          },
          dataLabels: {
            name: {
              show: false,
            },
            value: {
              color: '#000000',
              offsetY: -2,
              fontSize: '18px',
              formatter: () => `${value} / ${max}`, // show absolute instead of %
            },
          },
        },
      },
      fill: {
        colors: [percent > 70 ? '#FF0000' : '#00B050'], //  red if >70%, else green
      },
      labels: ['Average Results'],
    };
  }

  ngOnInit(): void {
    this.sseSub = this.sseService.getSSEComp('comp3').subscribe((data: any) => {
      for (const key in data) {
        if (typeof data[key] === 'number') {
          data[key] = parseFloat(data[key].toFixed(2));
        }
      }
      this.isStopped = data['MotorCurrent'] <= 50;
      if (this.isStopped && this.com3) {
        this.com3 = { ...this.com3, MotorCurrent: data['MotorCurrent'] };
        return;
      }
      this.com3 = data;
      // console.log(this.com3['InletAirTempStage3']);

      // Convert Fahrenheit to Celsius for Lube Oil Temp: round((5 * (rawLubeOilTemp * 100) - 160) / 9)
      const rawLubeOilTemp = this.com3['LubeOilTemp'] ?? this.com3['AI_5_COMP3'] ?? this.com3['AI-5-COMP3'];
      const convertedLubeOilTemp = rawLubeOilTemp !== undefined && rawLubeOilTemp !== null
        ? Math.round((5 * (Number(rawLubeOilTemp) * 100) - 160) / 9)
        : rawLubeOilTemp;

      this.com3['LubeOilTemp'] = convertedLubeOilTemp;

      // Convert Fahrenheit to Celsius: round((5 * AI_16_COMP3 - 160) / 9)
      const rawDischargeTemp = this.com3['DischargeAirTemp'] ?? this.com3['AI_16_COMP3'] ?? this.com3['AI-16-COMP3'];
      const convertedDischargeTemp = rawDischargeTemp !== undefined && rawDischargeTemp !== null
        ? Math.round((5 * Number(rawDischargeTemp) - 160) / 9)
        : rawDischargeTemp;

      this.com3['DischargeAirTemp'] = convertedDischargeTemp;

      // Convert Fahrenheit to Celsius: round((5 * val - 160) / 9)
      const rawInletStage2 = this.com3['InletAirTempStage2'] ?? this.com3['InletAirTemStage'] ?? this.com3['InletAirTempStage'];
      const convertedInletStage2 = rawInletStage2 !== undefined && rawInletStage2 !== null
        ? Math.round((5 * Number(rawInletStage2) - 160) / 9)
        : rawInletStage2;

      this.com3['InletAirTempStage2'] = convertedInletStage2;

      const rawInletStage3 = this.com3['InletAirTempStage3'] ?? this.com3['InletAirTempStage2_3'];
      const convertedInletStage3 = rawInletStage3 !== undefined && rawInletStage3 !== null
        ? Math.round((5 * Number(rawInletStage3) - 160) / 9)
        : rawInletStage3;

      this.com3['InletAirTempStage3'] = convertedInletStage3;

      this.updateChart('chartOptions1', convertedLubeOilTemp, 60);
      this.updateChart('chartOptions2', convertedDischargeTemp, 60);
      this.updateChart('chartOptions3', convertedInletStage2, 60);
      this.updateChart('chartOptions4', convertedInletStage3, 60);

      this.updateChart('chartOptions5', this.com3['MotorCurrent'], 300);
      this.updateChart('chartOptions6', this.com3['VibrationStgae1'], 100);
      this.updateChart('chartOptions7', this.com3['VibrationStage2'], 100);
      this.updateChart('chartOptions8', this.com3['VibrationStgae3'] || 0, 100);

      // Lube oil pressure: (LubeoilPressure * 100) / 14.1 (psi to kg/cm²)
      const rawLubeoilPressure = this.com3['LubeoilPressure'] ?? this.com3['LubeOilPressure'];
      const convertedLubeoilPressure = rawLubeoilPressure !== undefined && rawLubeoilPressure !== null
        ? parseFloat(((Number(rawLubeoilPressure) * 100) / 14.1).toFixed(2))
        : rawLubeoilPressure;

      this.com3['LubeoilPressure'] = convertedLubeoilPressure;

      // System pressure: SystemPressure / 14.1 (psi to kg/cm²)
      const rawSystemPressure = this.com3['SystemPressure'];
      const convertedSystemPressure = rawSystemPressure !== undefined && rawSystemPressure !== null
        ? parseFloat((Number(rawSystemPressure) / 14.1).toFixed(2))
        : rawSystemPressure;

      this.com3['SystemPressure'] = convertedSystemPressure;

      // =========================================================================
      // SCADA COMPENSATION FLOW MULTIPLIER (1.33068) - KEEPING COMMENTED AS REQUESTED
      // Tag in SCADA: COMP3_COMPENTATION_FLOW_Sd (~19340.2 Nm³/hr)
      // Raw tag in OPC Logger: AirFlow (~14534 Nm³/hr)
      // Ratio: 19340.2 / 14534 = 1.33068
      //
      // const rawAirFlow = this.com3['AirFlow'];
      // const convertedAirFlow = rawAirFlow !== undefined && rawAirFlow !== null
      //   ? parseFloat((Number(rawAirFlow) * 1.33068).toFixed(1))
      //   : rawAirFlow;
      // this.com3['AirFlow'] = convertedAirFlow;
      // =========================================================================

      this.updateRadialChart('chartROptions1', convertedLubeoilPressure, 10, 'kg/cm²');
      this.updateRadialChart('chartROptions2', convertedSystemPressure, 10, 'kg/cm²');
      this.updateRadialChart('chartROptions3', this.com3['AirFlow'], 30000, 'Nm³/hr');
      this.updateRadialChart('chartROptions4', this.com3['RUN_HR_COMP3'], 100000);
    });
  }

  private updateRadialChart(
    chartKey: 'chartROptions1' | 'chartROptions2' | 'chartROptions3' | 'chartROptions4',
    value: number,
    max: number,
    unit: string = ''
  ): void {
    const percent = (value / max) * 100;
    const currentOptions = this[chartKey] as any;
    this[chartKey] = {
      ...currentOptions,
      series: [percent], // Apex expects % fill (0–100)
      plotOptions: {
        ...currentOptions.plotOptions,
        radialBar: {
          ...currentOptions.plotOptions?.radialBar,
          dataLabels: {
            ...currentOptions.plotOptions?.radialBar?.dataLabels,
            value: {
              ...currentOptions.plotOptions?.radialBar?.dataLabels?.value,
              color: '#000000',
              formatter: () => {
                const formattedValue = parseFloat(Number(value).toFixed(2));
                return unit ? `${formattedValue} ${unit}` : `${formattedValue}`;
              }, // display actual numbers
            },
          },
        },
      },
      fill: {
        ...currentOptions.fill,
        colors: [percent > 70 ? '#FF0000' : '#00B050'], // dynamic color
      },
    };
  }

  private updateChart(
    chartKey: 'chartOptions1' | 'chartOptions2' | 'chartOptions3' | 'chartOptions4' | 'chartOptions5' | 'chartOptions6' | 'chartOptions7' | 'chartOptions8',
    value: number,
    limit: number
  ): void {
    if (this[chartKey]) {
      this[chartKey].series = [
        {
          name: 'Actual',
          data: [
            {
              x: '',
              y: value,
              goals: [
                {
                  name: 'Expected',
                  value: limit,
                  strokeWidth: 5,
                  strokeColor: '#BD4CC7',
                },
              ],
            },
          ],
        },
      ];
      this[chartKey].xaxis = { min: 0, max: limit, tickAmount: 5 };
    }
  }

  ngOnDestroy(): void {
    if (this.sseSub) {
      this.sseSub.unsubscribe();
    }
  }
}

