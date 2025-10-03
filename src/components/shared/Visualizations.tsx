import styles from './Visualizations.module.css';
interface VazualizationsProps {
    temperatureData: number;
    precipitationData: number;
}
export default function Visualizations({temperatureData,precipitationData}:VazualizationsProps) {

  return (<>
    <div className={styles.mainViz}>Visualizations</div>
    <div className={styles.vizContainer}>
        <div className={styles.vizBox}>
            <h3>Temperature Visualization {temperatureData}F </h3>
            {temperatureData && 
                <div>
                    <div className={styles.marginBottomNeg12px}> 150F</div>
                    <div className={styles.temperatureContainer} >
                        <div 
                            className={styles.temperatureBar}
                            style={{ height: `${(temperatureData+50)/2}%` }}
                        >
                            <div className={styles.rainLabelNumbers}>
                                <span>{temperatureData}F</span>
                                <span> -50F</span>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </div>
        <div className={styles.vizBox}>
            <h3>Chance of Rain {precipitationData}%</h3>
            {precipitationData && 
                <div>
                    <div className={styles.marginBottomNeg12px}> 100%</div>
                    <div className={styles.temperatureContainer} >
                        <div 
                            className={styles.temperatureBar}
                            style={{ height: `${precipitationData}%` }}
                        >
                            <div className={styles.rainLabelNumbers}>
                                <span>{precipitationData}%</span>
                                <span> 0%</span>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </div>
    </div>

  </>
  )
}