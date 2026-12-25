// Localized text keyed by publication version. Geometry and TeX use the shared source.
window.PAPER_EN.papers = {
  "rise": {
    "abstract": "For post-training of small language models (SLMs), reinforcement learning (RL) is often limited by insufficient successful exploration, while supervised fine-tuning (SFT) tends to yield rigid imitation and poor generalization; supervised reinforcement learning (SRL) bridges the two, but existing methods neglect reasoning quality in multi-turn interactive environments and over-rely on expensive expert LLMs. RISE proposes a reasoning-induced supervised reinforcement learning framework with an expert co-training mechanism.",
    "lead": "Score reasoning and actions separately, and let the expert intervene only when the verifier judges the decision unreliable.",
    "name": "RISE",
    "steps": [
      [
        "Split each turn's output",
        "Decompose each turn's output into reasoning and action, evaluating the thought process and the execution choice separately."
      ],
      [
        "Score advantages separately",
        "Reasoning is scored by information gain, actions by similarity to the expert. The two reward sets are normalized separately."
      ],
      [
        "Add supervisory signal",
        "When all in-group rewards are zero, add supervised correction and check whether reasoning and action are consistent."
      ],
      [
        "Call expert on demand",
        "The decision model first proposes an action. If verification passes it is executed; otherwise expert guidance is requested."
      ]
    ],
    "title": "ALFWorld success rate · mean ± std over 4 independent runs",
    "highlight": "On out-of-distribution ALFWorld tasks, RISE reaches an average success rate of 69.96%, higher than RSRL+SR (66.86%) and lower than the expert LLM (73.67%).",
    "columns": [
      "Method",
      "In-distribution (%)",
      "Out-of-distribution (%)"
    ],
    "rows": [
      [
        "RSRL+SR",
        "69.04 ± 1.46",
        "66.86 ± 1.26"
      ],
      [
        "Expert LLM",
        "74.64 ± 1.85",
        "73.67 ± 1.86"
      ],
      [
        "RISE",
        "73.38 ± 1.84",
        "69.96 ± 0.81"
      ]
    ]
  },
  "shelora": {
    "abstract": "Federated fine-tuning enables large language models (LLMs) to leverage decentralized private data, but client gradients can still be inverted to recover private information. Existing privacy techniques typically incur performance degradation and high computation and communication overhead, making them hard to adapt to cross-device clients that are heterogeneous in both data distribution and device capability. SHE-LoRA combines selective homomorphic encryption (SHE) with low-rank adaptation (LoRA) for efficient privacy-preserving federated LoRA tuning.",
    "lead": "First negotiate which columns to protect, then align aggregation positions so clients with different ranks can fine-tune together.",
    "name": "SHE-LoRA",
    "steps": [
      [
        "Negotiate sensitive columns",
        "Each client evaluates parameter sensitivity and negotiates the columns to encrypt, keeping encryption scale under control."
      ],
      [
        "Gather encrypted columns",
        "Column permutation places selected positions contiguously, and homomorphic encryption is applied only to the selected part."
      ],
      [
        "Align aggregation by column",
        "Aggregate updates according to original column correspondence, avoiding summing different columns after permutation."
      ],
      [
        "Adapt to device rank",
        "Refactor the aggregated result into low-rank factors that each client can train."
      ]
    ],
    "title": "Per-round communication overhead reduction · range across two baselines",
    "highlight": "Compared with full CKKS encryption and MaskCrypt, SHE-LoRA reduces per-round communication overhead by at least 98.18% on both models.",
    "columns": [
      "Model",
      "Communication overhead reduction"
    ],
    "rows": [
      [
        "OpenLLaMA-3B",
        "98.18%–99.71%"
      ],
      [
        "BERT-Large",
        "98.18%–98.78%"
      ]
    ]
  },
  "pfrl-dm": {
    "abstract": "Load data in large-scale cloud environments is increasingly complex, and federated reinforcement learning (FRL) can collaboratively train task schedulers without exposing private data. However, exploratory experiments show that cross-cloud heterogeneity (differences in resource specifications and load patterns) significantly degrades existing FRL performance. This work proposes a personalized FRL method, PFRL-DM, for collaborative task scheduling in heterogeneous environments.",
    "lead": "Use two value networks to retain local experience, so each cloud receives a different aggregated model.",
    "name": "PFRL-DM",
    "steps": [
      [
        "Build heterogeneous envs",
        "Construct distinct scheduling environments per cloud based on its compute resources, memory, and task load."
      ],
      [
        "Evaluate with twin nets",
        "Local training consults both public and local value networks to balance shared experience and environmental differences."
      ],
      [
        "Compute attention weights",
        "The server uses multi-head attention to estimate each source model's contribution to the target client."
      ],
      [
        "Send personalized model",
        "Each cloud receives its own aggregation, schedules tasks locally, and collects new trajectories."
      ]
    ],
    "title": "PFRL-DM · Heterogeneous cloud task scheduling",
    "highlight": "In mixed-load tests with 10 cloud clients, PFRL-DM shortens average response time and makespan relative to MFPO while improving resource utilization.",
    "columns": [
      "Scheduling metric",
      "Performance vs. MFPO"
    ],
    "rows": [
      [
        "Average response time",
        "Shorter"
      ],
      [
        "Average makespan",
        "Shorter"
      ],
      [
        "Average resource utilization",
        "Higher"
      ]
    ]
  },
  "p3-ipdps": {
    "abstract": "Workload patterns differ across cloud providers, and privacy constraints limit how much of each user’s workload a single provider can observe. P3Forecast uses federated generative adversarial networks (GANs) to let providers train personalized forecasting models together without sharing raw workload data.",
    "lead": "First assess whether synthetic workloads preserve real temporal patterns, then determine aggregation weights for each cloud's model.",
    "name": "P3Forecast",
    "steps": [
      [
        "Align workload patterns",
        "Align peaks and valleys of real and synthetic series to reduce the impact of sequence length on quality evaluation."
      ],
      [
        "Aggregate by quality",
        "Assign weights based on pattern similarity so synthetic quality influences the global generative model."
      ],
      [
        "Augment local samples",
        "Each cloud uses the generator to supplement locally missing workload patterns, alleviating distribution discrepancies."
      ],
      [
        "Train local predictor",
        "Filter training data by the information content of synthetic samples and adaptively adjust the learning rate."
      ]
    ],
    "title": "P3Forecast · IPDPS conference version",
    "highlight": "With each cloud using its optimal post-training parameters, P3Forecast improves cross-cloud average forecasting accuracy by 19.5% over FedProx and 46.7% over GRU.",
    "columns": [
      "Baseline",
      "Forecasting accuracy gain"
    ],
    "rows": [
      [
        "FedProx",
        "19.5%"
      ],
      [
        "FedAvg",
        "22.4%"
      ],
      [
        "GRU",
        "46.7%"
      ]
    ]
  },
  "deeptrack": {
    "abstract": "DeepTrack identifies health disparities during the COVID-19 pandemic and tracks the factors associated with them. It combines geographic and socioeconomic data from multiple sources and uses machine learning to select features related to race, social vulnerability, behavior and diet. It measures their associations with infection and mortality rates to help target improvements in care.",
    "lead": "Taking multi-source geographic and social data as input, three feature-selection methods screen and rank key determinants of COVID-19 health disparities.",
    "name": "DeepTrack 2021",
    "steps": [
      [
        "Collect multi-source data",
        "Aggregate KFF, USAFacts, census, YouGov, and Kaggle diet data."
      ],
      [
        "Preprocess data",
        "Organize cases, deaths, population, and social vulnerability indicators by state and county, and compute infection and mortality rates."
      ],
      [
        "Select features",
        "Rank determinants with three feature-selection approaches: classifier-based, correlation-based, and ReliefF."
      ],
      [
        "Track determinants",
        "Analyze and track high-impact factors across race, social vulnerability, mask behavior, and diet."
      ]
    ],
    "title": "Pearson correlations of ethnic population shares with average infection and mortality rates in Florida county data (Table I)",
    "highlight": "In Florida county-level data, the Black population share is positively correlated with infection rate (Pearson r = 0.3828).",
    "columns": [
      "Ethnic group",
      "Correlation with infection rate",
      "Correlation with mortality rate"
    ],
    "rows": [
      [
        "White alone",
        "-0.31591",
        "-0.2126"
      ],
      [
        "Black or African American alone",
        "0.3828",
        "0.2271"
      ],
      [
        "American Indian & Alaska Native alone",
        "0.1571",
        "0.0488"
      ],
      [
        "Native Hawaiian & Other Pacific Islander alone",
        "0.2099",
        "0.5507"
      ]
    ]
  },
  "geoobf": {
    "abstract": "To protect the location privacy of mobile workers on roads in spatial crowdsourcing, GeoObf models road network topology and dynamic traffic as a weighted directed graph, formulates the optimal geographic obfuscation function as a linear program, and accelerates solving via constraint reduction and Dantzig-Wolfe decomposition, maximizing expected inference error while preserving task assignment efficiency.",
    "lead": "Model road-constrained worker movement as a weighted directed graph and efficiently generate the optimal geographic obfuscation matrix via linear programming and column generation.",
    "name": "GeoObf 2020",
    "steps": [
      [
        "Model road-network graph",
        "Discretize locations into nodes, connect neighbors by shortest-path weights, and build a dynamic weighted directed graph."
      ],
      [
        "Model obfuscation function",
        "Build an LP with the obfuscation matrix as variables and expected inference error as objective, jointly with assignment and GI constraints."
      ],
      [
        "Constrain safe region",
        "Use assignment sensitivity analysis to derive a critical region for each obfuscated location, restricting posteriors to the safe region."
      ],
      [
        "Decompose for speedup",
        "Exploit the angular block structure of the constraint matrix for Dantzig-Wolfe decomposition, solving master and subproblems iteratively."
      ]
    ],
    "title": "Effect of GI constraint reduction on road networks in different Rome regions (Table 1)",
    "highlight": "In Rome road-network experiments, all four listed regions reduce location privacy constraints by over 99%.",
    "columns": [
      "Region",
      "H/K ratio",
      "GI constraint reduction"
    ],
    "rows": [
      [
        "A",
        "1.31",
        "99.9%"
      ],
      [
        "B",
        "1.42",
        "99.8%"
      ],
      [
        "D",
        "1.28",
        "99.7%"
      ],
      [
        "I",
        "1.22",
        "99.4%"
      ]
    ]
  },
  "mobicharger-conf": {
    "abstract": "For dynamic wireless charging on urban road networks, MobiCharger combines trajectories and habitual routes, estimates road-segment EV density with a Gamma distribution, and uses reinforcement learning to decide the number of MEDs and their routes. In a 24-hour simulation with 1,000 EVs in Shenzhen, median SoC increases by about 50% and charging counts increase by about 100%.",
    "lead": "Estimate road-segment EV arrival density from vehicle trajectories and habitual routes, then use reinforcement learning to periodically decide the number and routes of service MEDs.",
    "name": "MobiCharger (MASS 2020)",
    "steps": [
      [
        "Model segment travel time",
        "Clean trajectories and identify habitual routes, modeling travel time per road segment with a Gamma distribution."
      ],
      [
        "Estimate arrival density",
        "Compute EV arrival probability per time window and accumulate segment-level EV density."
      ],
      [
        "Define state and action",
        "State comprises MED locations and reachable-segment potential EV counts; actions output target segments."
      ],
      [
        "Reward-driven routing",
        "Reward balances serviceable EV count, MED service delay, and number of service MEDs."
      ]
    ],
    "title": "Shenzhen simulation results with 1,000 EVs over 24 hours",
    "highlight": "In an all-day simulation with 1,000 EVs in Shenzhen, MobiCharger raises median state of charge by about 50%.",
    "columns": [
      "Metric",
      "Experimental comparison result"
    ],
    "rows": [
      [
        "Daily charging count of about 80% of EVs",
        "MobiCharger exceeds 25 times; WPT-Opt/Schedule/MORP at least 5 times"
      ],
      [
        "All-period median EV SoC",
        "MobiCharger improves by about 50% over baselines"
      ],
      [
        "Charging count of all EVs",
        "MobiCharger increases by about 100% over baselines"
      ],
      [
        "Average traffic flow",
        "MC > WPT-Opt > MORP > Schedule"
      ]
    ]
  },
  "cdguide-conf": {
    "abstract": "CD-Guide targets electric taxi dispatching and charging: it filters historical demand using chi-square distance between building-label histograms, infers next-period demand by regression, estimates predictability from sequence entropy, and uses reinforcement learning to decide target regions and charging. In a 24-hour simulation with 1,000 taxis in Shenzhen, served passengers increase by about 100% and average SoC stays above 80%.",
    "lead": "Filter historical demand with similar stochastic factors via building-label histogram distances and regress to forecast, then use reinforcement learning to jointly optimize electric taxi dispatching and charging.",
    "name": "CD-Guide (MASS 2020)",
    "steps": [
      [
        "Filter similar history",
        "Use chi-square distance between building-label histograms to pick historical demand most similar to the current period."
      ],
      [
        "Regress to infer demand",
        "Use similar historical histograms as training data, solve weights by least squares, and predict next-period demand."
      ],
      [
        "Estimate predictability",
        "Invert historical demand sequence entropy to obtain maximum predictability and correct the next-period estimate accordingly."
      ],
      [
        "Decide dispatch/charge",
        "State comprises candidate-region demand and service capacity; actions output the region to enter and whether to charge."
      ]
    ],
    "title": "Shenzhen simulation results with 1,000 electric taxis over 24 hours",
    "highlight": "In an all-day simulation with 1,000 electric taxis in Shenzhen, CD-Guide increases daily served passengers by about 100%.",
    "columns": [
      "Metric",
      "Experimental comparison result"
    ],
    "rows": [
      [
        "Inference sMAPE (>90% regions)",
        "CD-Guide < BilinearPoisson < Similar"
      ],
      [
        "Share of regions relative to BilinearPoisson",
        "About 75% lower, about 20% similar, about 5% slightly higher"
      ],
      [
        "Daily served passengers",
        "About 100% higher than existing methods; Total > CD-Guide > PrivateHunt > Baseline"
      ],
      [
        "All-period average SoC",
        "Remains above 80%"
      ]
    ]
  },
  "mobirescue-conf": {
    "abstract": "MobiRescue targets flood rescue dispatch, training an SVM on rainfall, wind speed, altitude and related factors to predict road-segment rescue requests, using team positions and request distribution as state, and applying reinforcement learning to select target segments while trading off request count, travel delay and number of service teams. In a 24-hour simulation of 100 rescue teams in Charlotte, computation took under 0.5 s and timely served requests were highest.",
    "lead": "Train an SVM on disaster factors to predict potential rescue requests per road segment, then use reinforcement learning to trade off request count, travel delay and number of service teams in dispatch.",
    "name": "MobiRescue (ICDCS 2020)",
    "steps": [
      [
        "Assess disaster impact",
        "Use precipitation, wind speed, altitude and traffic-flow changes to analyze disaster severity across regions."
      ],
      [
        "Predict rescue requests",
        "Train an SVM with precipitation, wind speed and altitude as features to determine whether people need rescue."
      ],
      [
        "Encode dispatch state",
        "Use rescue team positions and predicted request counts per segment as state for a reinforcement learning model that selects target segments."
      ],
      [
        "Optimize reward dispatch",
        "The reward trades off completed requests, travel delay and number of service teams, updating rescue team routes periodically."
      ]
    ],
    "title": "Charlotte flood scenario: 100 rescue teams, 24-hour simulation results",
    "highlight": "In the 100-team simulation, MobiRescue takes under 0.5 s per dispatch, versus about 300 s for integer programming.",
    "columns": [
      "Metric",
      "Experimental comparison"
    ],
    "rows": [
      [
        "Timely served requests within 30 min",
        "MobiRescue > Rescue > Schedule"
      ],
      [
        "Average travel delay",
        "MobiRescue < Rescue < Schedule"
      ],
      [
        "Dispatch computation time",
        "MobiRescue < 0.5 s; integer programming about 300 s"
      ]
    ]
  },
  "mobicharger-poster": {
    "abstract": "MobiCharger targets vehicle-to-vehicle dynamic wireless charging, analyzing trajectories to find that vehicles have regular routes and EV counts vary clearly by time of day, combining current trajectories with regular routes to estimate per-segment EV density, and using reinforcement learning every 30 min to determine the number and routes of MEDs. In Shenzhen trajectory-driven experiments, median SoC rose about 50% and charging counts increased about 100%.",
    "lead": "Combine current trajectories with regular routes to estimate per-segment EV density, then use reinforcement learning to set the number and routes of service MEDs every 30 min.",
    "name": "MobiCharger (ICDCS 2020)",
    "steps": [
      [
        "Analyze regular routes",
        "Analyze taxi trajectories to find that most vehicles repeatedly travel a limited set of regular routes."
      ],
      [
        "Estimate segment density",
        "Combine current trajectories with regular routes to estimate EV presence density by segment and time period."
      ],
      [
        "Learn charging routes",
        "Feed MED locations and EV density into a reinforcement learning model that outputs MED travel directions."
      ],
      [
        "Adjust dispatch periodically",
        "Every 30 min, adjust the number of service MEDs and each one's route based on traffic-flow changes."
      ]
    ],
    "title": "Results on 15,610 Shenzhen taxi trajectories",
    "highlight": "In Shenzhen taxi trajectory experiments, MobiCharger increased EV charging counts by about 100%.",
    "columns": [
      "Metric",
      "Experimental comparison"
    ],
    "rows": [
      [
        "Median EV SoC across all periods",
        "About 50% higher than existing methods"
      ],
      [
        "EV charging counts",
        "About 100% more than existing methods"
      ]
    ]
  },
  "wpt-opt-conf": {
    "abstract": "WPT-Opt targets en-route wireless charging efficiency for electric vehicles, building a non-cooperative Stackelberg game between a central controller and vehicles from Shenzhen travel data to predict future traffic density and optimize speeds to avoid congestion; SUMO experiments show reduced charging wait time and station-finding time.",
    "lead": "Predict future vehicle density on charging lanes and their approach segments, and use a Stackelberg game so vehicles coordinate speed adjustments with the central controller to avoid congestion and minimize charging time cost.",
    "name": "WPT-Opt Conference Version 2019",
    "steps": [
      [
        "Predict future traffic",
        "Use vehicle-reported trajectories and segment travel-time distributions to predict next-period arrival probabilities per segment and vehicle density."
      ],
      [
        "Build speed utility",
        "Model driver utility for choosing speed given expected density as log satisfaction minus Sigmoid congestion risk."
      ],
      [
        "Solve game equilibrium",
        "The controller proposes candidate densities, vehicles report optimal speeds, and the controller then chooses the density maximizing charging service efficiency."
      ],
      [
        "Validate service efficiency",
        "Simulate 10,000 electric vehicles for 24 hours on the Shenzhen road network and compare the proposed method with baselines."
      ]
    ],
    "title": "SUMO results for WPT-Opt and comparison methods",
    "highlight": "In a Shenzhen simulation of 10,000 electric vehicles, WPT-Opt's average charging time cost was lower than Recommend and Baseline.",
    "columns": [
      "Metric",
      "WPT-Opt",
      "Recommend",
      "Baseline"
    ],
    "rows": [
      [
        "Non-charging wait time",
        "Lowest",
        "Close to Baseline",
        "Highest (>80% charging >0.1 h)"
      ],
      [
        "Station-finding time",
        "Shortest",
        "Longer than Baseline during 04:00–09:00",
        "Longest (up to about 2.5 h after 09:00)"
      ],
      [
        "Average charging time cost",
        "Lower than both baselines",
        "Close to Baseline",
        "Highest"
      ],
      [
        "Network-wide vehicle flow",
        "Highest",
        "Middle",
        "Lowest"
      ]
    ]
  },
  "mobiambulance": {
    "abstract": "MobiAmbulance targets disaster ambulance dispatch, comparing pre- and post-disaster traffic flow, determining segment connectivity by threshold to update the road network, and selecting routes via a weighted function of request coverage and travel delay with periodic updates. In a 24-hour simulation of 500 ambulances in Charlotte, it completed more requests than Schedule and Deploy with lower travel delay than both.",
    "lead": "Update the post-disaster available road network from traffic-flow changes, then select and periodically update ambulance routes via a weighted function of covered requests and travel delay.",
    "name": "MobiAmbulance (ICCCN 2019)",
    "steps": [
      [
        "Determine connectivity",
        "Compare normal pre-disaster and current post-disaster traffic flow, and decide segment passability by threshold γ."
      ],
      [
        "Build updated network",
        "Enumerate Euler paths over passable segments and select the updated road network graph with minimum total travel delay."
      ],
      [
        "Define dispatch actions",
        "An action assigns each ambulance a target segment, with Dijkstra computing the shortest travel path."
      ],
      [
        "Weighted routing dispatch",
        "Select and periodically update ambulance routes via a weighted function of coverable requests and travel delay."
      ]
    ],
    "title": "Charlotte 500-ambulance, 24-hour simulation results",
    "highlight": "In a full-day Charlotte simulation of 500 ambulances, MobiAmbulance completed more pickup requests than Schedule and Deploy.",
    "columns": [
      "Metric",
      "Experimental comparison"
    ],
    "rows": [
      [
        "Average completed patient pickup requests",
        "MobiAmbulance > Schedule > Deploy"
      ],
      [
        "Average travel delay",
        "MobiAmbulance < Schedule < Deploy"
      ]
    ]
  },
  "pickachu": {
    "abstract": "Electric taxis spend much time searching for passengers, finding chargers and charging. Based on a full year of Shenzhen taxi trajectories, PickaChu scores urban districts by passenger arrival volume, weighted building-function mix and arrival frequency, estimates reachable charge with KDE, and uses multi-objective optimization to determine the districts and number of wireless opportunistic chargers, letting vehicles recharge while waiting for passengers.",
    "lead": "Score urban districts by passenger arrival likelihood, then deploy wireless opportunistic chargers via multi-objective optimization so taxis charge while waiting.",
    "name": "PickaChu 2018",
    "steps": [
      [
        "Weight building functions",
        "Weight by building-category weights and their share in a district to measure the district's potential passenger appeal."
      ],
      [
        "Measure arrival frequency",
        "Use DFT and ACF to find significant periodic patterns, weighted by amplitude to obtain passenger arrival frequency."
      ],
      [
        "Estimate reachable charge",
        "Fit the trip distribution with a KDE over trajectory lengths to infer expected remaining charge reachable in each district."
      ],
      [
        "Solve deployment plan",
        "Minimize cost and maximize passenger opportunity under expected-charge and total-charging-power constraints."
      ]
    ],
    "title": "Shenzhen 1,000 electric taxis · 24-hour simulation",
    "highlight": "In the Shenzhen electric taxi simulation, PickaChu's passenger-carrying time share is 92%, versus 77% for pCruise.",
    "columns": [
      "Method",
      "Passenger-carrying time share"
    ],
    "rows": [
      [
        "PickaChu",
        "92%"
      ],
      [
        "pCruise",
        "77%"
      ],
      [
        "OCSD",
        "57%"
      ],
      [
        "Baseline",
        "59%"
      ]
    ]
  },
  "mobit-conf": {
    "abstract": "In vehicular delay-tolerant networks, opportunistic routing's contact records poorly predict the future while trajectory routing relies on access points. MobiT is collected and scheduled in a distributed way by service vehicles and roadside units: vehicles report an initial trajectory once, arrival times are corrected by per-period segment congestion status, and regular routes plus friend relationships let packets reach RSUs first and wait for vehicles.",
    "lead": "Schedule with service vehicles and RSUs, predicting arrivals from a single reported initial trajectory plus time-period congestion status so packets reach an RSU early and wait for the vehicle.",
    "name": "MobiT 2017",
    "steps": [
      [
        "Collect initial trajectory",
        "Service vehicles collect the initial trajectory reported at departure and exchange information with RSUs."
      ],
      [
        "Correct arrival times",
        "Use per-period segment congestion status and delay tables to correct estimated arrival times at each trajectory position."
      ],
      [
        "Match long-term mobility",
        "When trajectories are unavailable, infer the destination vehicle's activity area from regular routes and friend relationships."
      ],
      [
        "Arrive early and wait",
        "Choose forwarding chains that deliver packets to the RSU before the destination vehicle arrives, so packets wait there for the vehicle."
      ]
    ],
    "title": "Metric rankings in Rome and San Francisco trajectory simulations (TTL 18–33 h)",
    "highlight": "In Rome and San Francisco trajectory simulations, MobiT has higher delivery success than STDFS and R3, and lower average delay.",
    "columns": [
      "Metric",
      "Rome trajectory ranking",
      "San Francisco trajectory ranking"
    ],
    "rows": [
      [
        "Delivery success rate",
        "MobiT > STDFS > R3",
        "MobiT > STDFS > R3"
      ],
      [
        "Average delivery delay",
        "MobiT < STDFS < R3",
        "MobiT < R3 < STDFS"
      ],
      [
        "Average information query count",
        "R3 < MobiT < STDFS",
        "R3 < MobiT < STDFS"
      ],
      [
        "Average vehicle memory usage",
        "R3 > Service > MobiT > STDFS",
        "Service > R3 > MobiT > STDFS"
      ]
    ]
  },
  "catcharger-conf": {
    "abstract": "CatCharger targets wireless-charging lane deployment on metropolitan road networks: from multi-source Shenzhen vehicle trajectories it extracts landmark traversal speeds and visit frequencies, then solves a minimum-cost deployment via quantization, entropy-minimizing clustering and KDE remaining-charge estimation; under the same budget the experiment selects 922 landmarks, keeping about 90% of vehicles running all day.",
    "lead": "Screen slow, frequently visited landmarks via traffic-attribute quantization and entropy-minimizing clustering, then predict remaining charge with KDE and solve a minimum-cost charging-lane deployment optimization.",
    "name": "CatCharger 2017",
    "steps": [
      [
        "Set lane length",
        "Clean multi-source trajectories, map them to nearest intersections, and derive the lane-length formula E=L·r/v."
      ],
      [
        "Quantize and cluster sites",
        "Bin attributes by 5 km/h and 1,000 visits/day, then use entropy-minimizing clustering to screen candidate landmarks."
      ],
      [
        "Estimate remaining charge",
        "Fit a KDE to trajectory lengths for arrival probability, and combine with energy consumption to compute expected remaining charge for candidate deployments."
      ],
      [
        "Optimize lane deployment",
        "Minimize unit-length cost times lane length by integer programming, subject to expected remaining charge not below a threshold."
      ]
    ],
    "title": "Shenzhen road network · same deployment budget",
    "highlight": "At equal cost in Shenzhen, about 90% of vehicles stayed operational at day’s end with CatCharger, versus 80% with MaxFlow and 30% with Random.",
    "columns": [
      "Method",
      "Share of vehicles running at day's end"
    ],
    "rows": [
      [
        "CatCharger",
        "About 90%"
      ],
      [
        "MaxFlow",
        "About 80%"
      ],
      [
        "Random",
        "About 30%"
      ]
    ]
  },
  "catcharge-poster": {
    "abstract": "The CatCharge poster version proposes a metropolitan wireless-charging lane deployment framework: based on multi-source Shenzhen vehicle trajectories it maps locations to intersections, quantifies landmark traversal speed and daily visit frequency, screens candidate landmarks by entropy-minimizing clustering, and fits a KDE to trajectory length, combining deployment cost with an expected remaining-charge constraint to determine lane locations and lengths.",
    "lead": "Screen low-speed, high-frequency landmarks from multi-source trajectories by entropy-minimizing clustering, and use KDE to infer remaining energy to optimize charging lane deployment.",
    "name": "CatCharge 2016",
    "steps": [
      [
        "Extract landmark tracks",
        "Clean multi-source vehicle records and map positions to nearest intersections, forming trajectories represented by intersection landmarks."
      ],
      [
        "Quantize traffic attributes",
        "Bin landmark attributes into interval indices by 5 km/h and 1,000 visits/day."
      ],
      [
        "Cluster candidate sites",
        "Group landmarks with similar attributes by entropy-minimizing clustering, selecting low-speed, high-frequency landmarks in each group as candidates."
      ],
      [
        "Estimate arrival probability",
        "Fit a KDE to trajectory length to estimate arrival probability and solve the minimum-cost deployment meeting the remaining-charge constraint."
      ]
    ],
    "title": "Shenzhen road network · trajectory observations from the poster",
    "highlight": "All seven functional zones in Shenzhen have candidate landmarks with daily visits over 10,000 and traversal speed below 60 km/h.",
    "columns": [
      "Item",
      "Observation/Setting",
      "Notes"
    ],
    "rows": [
      [
        "Multi-source vehicle data",
        "Taxi 15,610; bus 14,262; customized bus 12,386",
        "July 2015, recording interval <30 s"
      ],
      [
        "Candidate landmark criteria",
        "Daily visits > 10⁴, traversal speed < 60 km/h",
        "Present in 7 functional zones but a small share"
      ],
      [
        "Trajectory length distribution",
        "Most trajectories <10,000 m",
        "Nonparametric KDE fitted for arrival probability"
      ]
    ]
  },
  "top-conf": {
    "abstract": "Vehicle trajectories can predict future road conditions, but existing speed-control methods consider only current traffic and may induce future congestion. TOP aggregates vehicle information to predict density and accident probability for each road segment in the next time slot, then uses a non-cooperative Stackelberg game between server and drivers to proactively avoid congestion while shortening travel time.",
    "lead": "Predict future segment density and accident probability from trajectories, then select density levels and speeds via a server–driver Stackelberg game.",
    "name": "TOP 2016",
    "steps": [
      [
        "Predict future density",
        "Estimate each vehicle's probability of appearing in the next time slot from its trajectory, and sum them to obtain segment density."
      ],
      [
        "Estimate accident risk",
        "Use historical accident records to compute the fraction of time each road segment is affected by accidents in each period."
      ],
      [
        "Define game utilities",
        "Drivers maximize log satisfaction minus congestion risk, while the server aims to maximize network-wide traffic flow."
      ],
      [
        "Solve equilibrium speeds",
        "The server proposes density levels, drivers report optimal speeds, and the server selects the level maximizing total flow."
      ]
    ],
    "title": "Method ranking on Rome and San Francisco trajectories (30 days)",
    "highlight": "In taxi trajectory experiments in Rome and San Francisco, TOP achieves the shortest average travel time, with driver satisfaction above 80% in both.",
    "columns": [
      "Trajectory",
      "Average speed ranking",
      "Average flow ranking",
      "Average travel time ranking",
      "Average satisfaction"
    ],
    "rows": [
      [
        "Rome",
        "TOP > RealSpeed > Signal",
        "TOP > RealSpeed > Signal",
        "Signal > RealSpeed > TOP (TOP lowest)",
        "TOP > RealSpeed > Signal (TOP > 80%)"
      ],
      [
        "San Francisco",
        "TOP > Signal > RealSpeed",
        "TOP > Signal > RealSpeed",
        "RealSpeed > Signal > TOP (TOP lowest)",
        "TOP > Signal > RealSpeed (TOP > 80%)"
      ]
    ]
  },
  "evplace": {
    "abstract": "Using real trajectories of 315 taxis in Rome over 30 days, EVReal analyzes characteristics such as traffic-flow concentration and fluctuations in active time, and formulates a facility-location integer program that maximizes captured traffic flow subject to installation cost, budget, and battery-range constraints; experiments show it outperforms Random and MaxInterest on multiple metrics.",
    "lead": "Extract arrival probabilities and range constraints from Rome taxi trajectories to formulate a charging-station placement integer program that maximizes captured flow under budget and battery-capacity limits.",
    "name": "EVReal 2016",
    "steps": [
      [
        "Analyze Rome trajectories",
        "Clean 30-day trajectories of 315 Rome taxis and extract intersection landmarks and O-D flow features."
      ],
      [
        "Model flow coverage",
        "Cover 16,443 O-D pairs, characterizing demand by active time and reachable distance."
      ],
      [
        "Formulate integer program",
        "Maximize captured traffic flow subject to energy conservation, battery capacity, charging availability, and total budget constraints."
      ],
      [
        "Solve and compare",
        "Solve with GLPK/Cbc and compare against Random and MaxInterest."
      ]
    ],
    "title": "EVReal deployment and performance comparison on Rome trajectories",
    "highlight": "On Rome taxi trajectories with a range of 50 km, EVReal covers all traffic flow using 11 charging stations.",
    "columns": [
      "Metric",
      "EVReal",
      "MaxInterest",
      "Random"
    ],
    "rows": [
      [
        "Average remaining battery (11 stations)",
        "Highest; worst case about 35%",
        "Second; lowest minimum value",
        "Lowest; second-lowest minimum value"
      ],
      [
        "Average required charging count",
        "Fewest",
        "Second",
        "Most"
      ],
      [
        "Average time to nearest station",
        "Shortest",
        "≈Random",
        "≈MaxInterest"
      ],
      [
        "Flow coverage (VR=50 km)",
        "1 station 640,619; 5 stations 644,386; 11 stations 645,047",
        "—",
        "—"
      ]
    ]
  },
  "tsearch-conf": {
    "abstract": "Node search in delay-tolerant networks suffers from long latency and high overhead due to tracking along the target's movement trajectory. TSearch has nodes record encounter locations and times, and guides the locator directly toward the target in the order of the target's latest encounter record, encounter records of its most frequently met friends, and the most recent preferred location, improving success rate and reducing latency on real traces.",
    "lead": "Replace tracking along the target's trajectory with encounter records, friend records, and preferred locations so the locator moves directly toward the target.",
    "name": "TSearch 2015",
    "steps": [
      [
        "Record encounter location",
        "On meeting, a node creates an encounter record with location and time for its neighbor and maintains a record table with TTL."
      ],
      [
        "Move to encounter site",
        "With a target encounter record, move directly to the recorded sub-area and reroute if an updated record arrives en route."
      ],
      [
        "Expand search scope",
        "Without a target record, follow records of the most frequently met friend, then go to the most recent preferred location and dispatch agents to search in parallel."
      ],
      [
        "Anchor messenger dispatch",
        "High-dwell nodes in each sub-area serve as anchors collecting the latest records; messengers synchronize among anchors and can piggyback records on demand."
      ]
    ],
    "title": "Quantitative results of TSearch on DART and DNET traces",
    "highlight": "On the DART trace (TTL 24 hours), TS* reduces average search latency by 30% versus TS (5900 seconds, about 1.64 hours).",
    "columns": [
      "Metric",
      "DART trace",
      "DNET trace"
    ],
    "rows": [
      [
        "Success rate: top preferred location only → top 4 (DART) / top 3 (DNET) preferred locations",
        "59% → 73%",
        "74% → 82%"
      ],
      [
        "Average search latency reduction of TS* vs. TS",
        "30% (5900 seconds)",
        "20% (651 seconds)"
      ],
      [
        "Average transmission overhead reduction of TS vs. TS*",
        "74% (2047 packets)",
        "78% (5603 packets)"
      ],
      [
        "Peak info entries per node / actual average memory",
        "210 entries / about 8.4KB",
        "50 entries / about 2KB"
      ]
    ]
  },
  "mobilecopy-conf": {
    "abstract": "In delay-tolerant networks, correlated node failures may cause all replicas of a file to be lost simultaneously. For community-based file sharing, MobileCopy determines the number of replicas by file popularity and restricts replica-holder combinations to groups to reduce complete-loss probability, while supporting efficient file lookup through a DHT-based replica index.",
    "lead": "Set replica counts by popularity and restrict candidate replica holders to limited node groups, trading more files affected per failure for lower complete-loss probability.",
    "name": "MobileCopy 2015",
    "steps": [
      [
        "Community role division",
        "Community head nodes maintain file indexes and replica decisions, while messenger nodes relay replicas and location information across communities."
      ],
      [
        "Set replicas by popularity",
        "Determine replica counts by popularity thresholds and use αS to constrain total storage in each popularity interval."
      ],
      [
        "Group-limited combinations",
        "Group nodes into sets of M+t nodes each and select replicas from only one group, reducing combinations from 220 to 12."
      ],
      [
        "Hash-indexed lookup",
        "Hash filenames to map to communities storing location information; requests locate replicas via messengers and head nodes before searching."
      ]
    ],
    "title": "DART replica grouping experiment · Data loss probability (1,000 experiments)",
    "highlight": "In the DART replica grouping experiment, MobileCopy's data loss probability is below 15% when 20% or 30% of nodes fail.",
    "columns": [
      "Method",
      "Node failure ratio 20% / 30%",
      "Node failure ratio 40%"
    ],
    "rows": [
      [
        "MobileCopy",
        "Below 15%",
        "About 90%"
      ],
      [
        "Uniform",
        "Below 20%",
        "100%"
      ],
      [
        "Random",
        "100%",
        "100%"
      ]
    ]
  },
  "selectiveshield": {
    "abstract": "Federated learning (FL) keeps data local, but shared gradients can still be exploited by gradient inversion attacks to reconstruct user privacy. Differential privacy (DP) and homomorphic encryption (HE) struggle to jointly balance privacy, model utility, and system overhead, especially in Non-IID heterogeneous settings. SelectiveShield proposes a lightweight hybrid defense framework that adaptively combines selective HE and DP to provide personalized privacy protection for clients with heterogeneous data distributions.",
    "lead": "A sensitivity score guides which parameters to encrypt, keep local, or share with added noise.",
    "name": "SelectiveShield",
    "steps": [
      [
        "Find sensitive parameters",
        "Each client evaluates parameter sensitivity by Fisher information and marks locally critical positions."
      ],
      [
        "Aggregate client votes",
        "Count the fraction of clients selecting each position; parameters reaching the consensus threshold enter the encrypted set."
      ],
      [
        "Assign three protections",
        "Encrypt consensus parameters, keep locally unique critical parameters local, and add noise to remaining parameters according to sensitivity."
      ],
      [
        "Dual-server aggregation",
        "Two servers divide aggregation and decryption, then send the updated model back to clients."
      ]
    ],
    "title": "Per-round communication (α = 0.1) and total training time reduction (20% encrypted)",
    "highlight": "On Fashion-MNIST (α = 0.1), SelectiveShield reduces per-round communication from 94.2 MB for MaskCrypt to 32.8 MB, a 65.2% decrease.",
    "columns": [
      "Dataset",
      "MaskCrypt → SelectiveShield (MB/round)",
      "Total time reduction"
    ],
    "rows": [
      [
        "CIFAR-10",
        "423.7 → 172.6",
        "17.92%"
      ],
      [
        "Fashion‑MNIST",
        "94.2 → 32.8",
        "9.71%"
      ]
    ]
  },
  "p3forecast": {
    "abstract": "Workload patterns differ across cloud providers, and privacy constraints limit how much of each user’s workload a single provider can observe. P3Forecast uses federated generative adversarial networks (GANs) to let providers train personalized forecasting models together without sharing raw workload data.",
    "lead": "First assess whether synthetic workloads preserve real temporal patterns, then determine aggregation weights for each cloud's model.",
    "name": "P3Forecast",
    "steps": [
      [
        "Align workload patterns",
        "Align peaks and valleys of real and synthetic series to reduce the impact of sequence length on quality evaluation."
      ],
      [
        "Aggregate by quality",
        "Assign weights based on pattern similarity so synthetic quality influences the global generative model."
      ],
      [
        "Augment local samples",
        "Each cloud uses the generator to supplement locally missing workload patterns, alleviating distribution discrepancies."
      ],
      [
        "Train local predictor",
        "Filter training data by the information content of synthetic samples and adaptively adjust the learning rate."
      ]
    ],
    "title": "P3Forecast · TPDS journal version",
    "highlight": "On the combined test set, P3Forecast Q+P improves average cross-cloud prediction accuracy by 23.7% over pFedMe and 64.5% over GRU.",
    "columns": [
      "Baseline method",
      "Q+P prediction accuracy improvement"
    ],
    "rows": [
      [
        "pFedMe",
        "23.7%"
      ],
      [
        "FedProx",
        "33.9%"
      ],
      [
        "FedAvg",
        "37.3%"
      ],
      [
        "WPMixer",
        "41.2%"
      ],
      [
        "GRU",
        "64.5%"
      ]
    ]
  },
  "joint-workload": {
    "abstract": "Critical workload forecasting across multi-cloud deployments requires cloud provider collaboration, yet real datasets show highly heterogeneous workloads and equally heterogeneous model preferences among providers. This work proposes a federated-learning-based joint privacy-preserving cloud workload forecasting framework that supports collaborative training under both workload heterogeneity and model-preference heterogeneity without exposing private workload data.",
    "lead": "Different clouds can use different prediction models, with only the structurally identical shared part participating in federated aggregation.",
    "name": "Joint workload forecasting",
    "steps": [
      [
        "Generate virtual workloads",
        "Calibrate synthetic workloads by temporal features and resource usage plans to supplement training samples."
      ],
      [
        "Separate two model types",
        "The shared model uses a unified structure, while personalized models retain each cloud's own architectural choices."
      ],
      [
        "Aggregate shared knowledge",
        "Upload and aggregate only shared-model updates; private workload data remains local."
      ],
      [
        "Distill to personal model",
        "Use the global shared model as teacher and combine it with local workloads to train the personalized predictor."
      ]
    ],
    "title": "Multi-cloud joint forecasting · Mean squared error",
    "highlight": "Compared with VHL and FedAvg, the joint forecasting method reduces average cross-cloud mean squared error by 57.7% and 64.1%, respectively.",
    "columns": [
      "Baseline method",
      "Prediction MSE reduction"
    ],
    "rows": [
      [
        "VHL",
        "57.7%"
      ],
      [
        "TGAN + FedAvg",
        "61.2%"
      ],
      [
        "FedAvg",
        "64.1%"
      ]
    ]
  },
  "tpam": {
    "abstract": "Application providers (APs) deploy services across multi-cloud environments such as JointCloud, federated clouds, and InterCloud, generating large volumes of cross-cloud traffic that require payments to ISPs. Existing fixed-price mechanisms lack market efficiency; this work proposes TPAM, a padding-based truthful auction mechanism for cross-cloud link bandwidth allocation and pricing.",
    "lead": "Use padding vectors to handle grouped cross-cloud bandwidth requests and price the buyer and seller separately.",
    "name": "TPAM",
    "steps": [
      [
        "Collect cross-cloud demands",
        "Applications submit demands for multiple links and specify acceptable allocation ratios."
      ],
      [
        "Solve padding vectors",
        "Solve linear programs for candidate applications and use padding vectors for winner determination."
      ],
      [
        "Match bandwidth suppliers",
        "Select winning requests by padding rules and match them with available suppliers offering the lowest price."
      ],
      [
        "Compute payments separately",
        "Applications pay critical values, while suppliers receive payments based on marginal cost."
      ]
    ],
    "title": "TPAM · Cross-cloud bandwidth auction",
    "highlight": "TPAM ensures truthfulness, individual rationality, budget balance and asymptotic efficiency in cross-cloud bandwidth auctions.",
    "columns": [
      "Theoretical property",
      "Proven result"
    ],
    "rows": [
      [
        "Participant incentives",
        "Satisfies truthfulness and individual rationality"
      ],
      [
        "Budget constraint",
        "Satisfies budget balance"
      ],
      [
        "Efficiency and computation",
        "Achieves asymptotic efficiency and is computationally feasible"
      ]
    ]
  },
  "mobirescue": {
    "abstract": "Under floods, effective rescue team dispatch is critical, yet existing methods either cannot handle flood scenarios or fail to accurately estimate rescue request distributions and adjust search accordingly. MobiRescue proposes a rescue team dispatch system based on human mobility data that maximizes timely rescues while minimizing rescue delay and the number of service teams.",
    "lead": "Jointly adjusts the number of rescue teams and search routes when floods alter road accessibility.",
    "name": "MobiRescue",
    "steps": [
      [
        "Predict rescue demand",
        "Combines population, natural, and road features to estimate which road segments are more likely to receive rescue requests."
      ],
      [
        "Plan coverage routes",
        "Builds a search graph from passable road segments and uses Euler-path methods to plan coverage routes."
      ],
      [
        "Dynamically guide search",
        "Rescue teams use reinforcement learning to select search actions based on the real-time environment and request distribution."
      ],
      [
        "Adjust teams and routes",
        "Reallocates teams after road conditions change, balancing timely response, rescue delay, and team count."
      ]
    ],
    "title": "MobiRescue · Flood Rescue Dispatch",
    "highlight": "In mobility-data experiments during Hurricane Florence, MobiRescue increased the number of rescue requests answered in time by about 43.4% on average over baselines.",
    "columns": [
      "Metric",
      "Reported result"
    ],
    "rows": [
      [
        "Timely responses (total)",
        "About 43.4% higher than baselines on average"
      ],
      [
        "Rescue time",
        "MR_RL took less time than MR_RL+Opt"
      ]
    ]
  },
  "adaplDp": {
    "abstract": "Federated learning (FL) avoids directly exposing data through local training, but model weight updates may still leak user privacy. Local differential privacy (LDP) protects clients by adding noise to model parameters, yet existing LDP-FL methods lack dynamic optimization of noise and utility under a given privacy budget. AdapLDP-FL studies noise optimization under LDP, adaptively tuning each client's noise and correcting model drift.",
    "lead": "Under a given privacy budget, adjusts both each client's noise magnitude and its update direction.",
    "name": "AdapLDP-FL",
    "steps": [
      [
        "Compare model divergence",
        "Clients start from the same global model, train on private data, and compute local deviations."
      ],
      [
        "Adjust noise scale",
        "A noise scaler tunes noise magnitude according to model divergence to suit each client."
      ],
      [
        "Correct update direction",
        "Compares the angle between the perturbed update and the global direction, correcting deviated updates."
      ],
      [
        "Aggregate corrected results",
        "The server aggregates corrected client models and broadcasts them to participating devices."
      ]
    ],
    "title": "CNN classification · mean gain at ε = 4, 6, 8",
    "highlight": "Under the same privacy budget, AdapLDP-FL improves classification accuracy over LDP-FL on all three datasets, with a mean gain of 9.5% on Fashion-MNIST.",
    "columns": [
      "Dataset",
      "Accuracy gain"
    ],
    "rows": [
      [
        "CIFAR-10",
        "8.5%"
      ],
      [
        "MNIST",
        "4.8%"
      ],
      [
        "Fashion-MNIST",
        "9.5%"
      ]
    ]
  },
  "robocharger": {
    "abstract": "Autonomous boats equipped with chargers or swappable batteries can act as mobile energy disseminators (MEDs), proactively maintaining the state of charge (SoC) of electric boats. Existing methods either cannot keep boats operating continuously without charging downtime or cannot be directly applied to charger scheduling on city-scale transport networks. RoboCharger proposes an autonomous charging-boat scheduling system for electric boats.",
    "lead": "Starting from boat flow distributions in canals, jointly plans the number of charging boats and their cruising routes.",
    "name": "RoboCharger",
    "steps": [
      [
        "Analyze vessel trajectories",
        "Analyzes vessel movement records in Amsterdam canals by waterway and time period."
      ],
      [
        "Estimate waterway flow",
        "Uses MinHash to estimate set similarity and infers boat flow in each area with spatiotemporal features."
      ],
      [
        "Build coverage routes",
        "Represents service waterways as a graph and uses the Chinese postman problem to generate routes covering target waterways."
      ],
      [
        "Jointly schedule chargers",
        "Determines fleet size and each boat's route from flow to maintain electric boats' remaining charge."
      ]
    ],
    "title": "RoboCharger · Electric Boat Recharging",
    "highlight": "On Amsterdam canal traces, RoboCharger raised daily mean charge by about 42% and charging events by about 53% over prior methods.",
    "columns": [
      "Metric",
      "Relative change"
    ],
    "rows": [
      [
        "All-day average state of charge (SoC)",
        "About 42% higher"
      ],
      [
        "Vessel charging count",
        "About 53% higher"
      ]
    ]
  },
  "abhe": {
    "abstract": "Cross-device federated learning (FL) enables privacy-preserving collaborative training across heterogeneous clients, but gradients may still leak information, requiring homomorphic encryption (HE). Per-gradient encryption and per-batch encryption on clients heterogeneous in data and system capability cause significantly longer training time or accuracy loss from gradient quantization, respectively. This work proposes an adaptive batched HE framework.",
    "lead": "Groups clients by capability first, then packs multiple gradients to reduce repeated encryption.",
    "name": "Adaptive Batched Encryption",
    "steps": [
      [
        "Compare sparsity",
        "Extracts sparsity vectors from a convolutional network and clusters using Euclidean and cosine distances."
      ],
      [
        "Select key levels",
        "Fuzzy rules assign key lengths to devices and group clients of the same level."
      ],
      [
        "Batch-encode gradients",
        "Shifts and fixed-point encodes gradients, concatenates values by capacity, then encrypts them as a whole."
      ],
      [
        "Aggregate group ciphertexts",
        "Aggregates within each group, decrypts, splits values, and recovers per-position gradient sums."
      ]
    ],
    "title": "Adaptive Batched Encryption · Dual Heterogeneity",
    "highlight": "With heterogeneous data and devices, batching vs. per-parameter Paillier cut traffic per round to <1/45 and sped up training by >31×.",
    "columns": [
      "Metric",
      "Per-parameter encryption / Batched encryption"
    ],
    "rows": [
      [
        "100-round training time",
        "Over 31×"
      ],
      [
        "Single-round communication cost",
        "Over 45×"
      ]
    ]
  },
  "mobicharger": {
    "abstract": "Dynamic wireless charging enables mobile energy disseminators (MEDs) to charge moving electric vehicles (EVs), but existing charging scheduling methods for wireless sensors cannot be directly applied to city-scale EV-to-EV dynamic wireless charging. MobiCharger proposes a mobile wireless charger guidance system that determines the number of serving MEDs and their optimal routes.",
    "lead": "Offline planning decides how many charging vehicles to dispatch; online policies revise routes based on real-time traffic.",
    "name": "MobiCharger",
    "steps": [
      [
        "Infer vehicle density",
        "Combines current trajectories with stable travel routines to estimate road-segment vehicle density per time period."
      ],
      [
        "Generate cruising routes",
        "Builds a cruising graph from vehicle distribution to generate candidate paths for mobile charging vehicles."
      ],
      [
        "Optimize initial deployment",
        "Balances charging vehicle count and serviceable vehicle count while considering EV remaining charge."
      ],
      [
        "Revise deployment online",
        "When traffic deviates from expectations, a reinforcement learning policy adjusts deployment using service opportunities and travel distance."
      ]
    ],
    "title": "MobiCharger · V2V Dynamic Charging",
    "highlight": "In urban vehicle trajectory experiments, MC_RL using MobiCharger's online policy increased vehicle charging counts by nearly 100% over Schedule and MORP.",
    "columns": [
      "Metric",
      "Reported result"
    ],
    "rows": [
      [
        "Fleet state of charge (medium SoC in paper)",
        "MC_RL and MC_Opt about 50% higher"
      ],
      [
        "Vehicle charging count",
        "MC_RL nearly 100% higher"
      ]
    ]
  },
  "cdguide": {
    "abstract": "Existing passenger demand inference methods cannot capture stochastic factors such as accidents and weather, leading to insufficient accuracy; existing taxi dispatch methods lack charging optimization and cannot be directly applied to electric taxis. CD-Guide proposes a charging and dispatch guidance method for electric taxis.",
    "lead": "Combines passenger seeking and charging scheduling in one decision to reduce service loss from charging.",
    "name": "CD-Guide",
    "steps": [
      [
        "Select similar history days",
        "Compares building-type distributions near passenger origins to select data similar to the current time period."
      ],
      [
        "Infer passenger demand",
        "Trains a regression model on selected historical samples to estimate passenger demand by region."
      ],
      [
        "Filter unreachable regions",
        "Uses vehicle remaining charge and travel distance to exclude candidate regions the vehicle cannot reach."
      ],
      [
        "Joint dispatch and charging",
        "Uses multi-objective optimization and reinforcement learning to select service regions and decide whether to charge immediately."
      ]
    ],
    "title": "CD-Guide · Electric Taxi Dispatch",
    "highlight": "In experiments on real taxi data, CD-Guide increased total passengers served by 100% and the fleet's minimum state of charge by 75% over baselines.",
    "columns": [
      "Metric",
      "Relative change"
    ],
    "rows": [
      [
        "Total passengers served",
        "Increase of 100%"
      ],
      [
        "Fleet minimum state of charge (SoC)",
        "Increase of 75%"
      ]
    ]
  },
  "catcharger": {
    "abstract": "Future transport systems will feature electrified public transit, and electric vehicles must operate continuously without charging downtime. Wireless power transfer (WPT) during driving is a solution, but how to deploy charging lanes on urban road networks to minimize deployment cost while ensuring continuous EV operation remains a challenge. CatCharger is the first work to address this problem.",
    "lead": "For charging lanes of equal length, slower vehicles receive more energy.",
    "name": "CatCharger",
    "steps": [
      [
        "Extract junction features",
        "At equal power and lane length, slower passage extends charging time; intersection visit frequency is also counted."
      ],
      [
        "Cluster, select junctions",
        "Clusters by passing speed and visit frequency, preferring low-speed, high-frequency intersections within each group."
      ],
      [
        "Evaluate remaining energy",
        "Uses kernel density estimation to infer vehicle arrivals and evaluates expected remaining energy under candidate layouts."
      ],
      [
        "Decide deployment locations",
        "Uses integer programming to select the lowest-cost deployment plan satisfying remaining-energy requirements."
      ]
    ],
    "title": "CatCharger · Wireless Charging Lane Siting",
    "highlight": "At equal deployment cost, CatCharger increased the share of EVs still operable at day's end by 12.5% over existing methods.",
    "columns": [
      "Comparison condition",
      "Gain in operable vehicle share"
    ],
    "rows": [
      [
        "Same deployment cost",
        "12.5%"
      ],
      [
        "Larger β (weekday)",
        "About 12.5%"
      ],
      [
        "Larger β (weekend)",
        "About 75%"
      ]
    ]
  },
  "wpt-opt-j": {
    "abstract": "The journal version extends the conference version with a normality test for travel times and modeling of vehicle friendship and queuing-based route choice, proposing WPT-Opt+ for more accurate road-segment density prediction and optimal speed solving; Shenzhen SUMO experiments show reduced charging waiting and charger-finding times, and trajectories from Rome and San Francisco validate generalization.",
    "lead": "Improves road-segment density prediction with vehicle friendship, route choice, and travel-time distribution, then solves for optimal speed via a non-cooperative Stackelberg game, proposing WPT-Opt and WPT-Opt+.",
    "name": "WPT-Opt (Journal Version) 2021",
    "steps": [
      [
        "Test travel-time normality",
        "Runs K-S tests on Shenzhen road-segment travel times, confirming normal distributions for most segments and computing probabilities."
      ],
      [
        "Identify vehicle friendship",
        "Measures spatial similarity via longest common subsequence and temporal similarity via two-sample K-S to compute friendship strength."
      ],
      [
        "Model route choice",
        "Builds Logit route choice from road-segment travel time, charging-lane passage, and M/M/1 waiting."
      ],
      [
        "Solve equilibrium speed",
        "Finds optimal speed via a Stackelberg game and incorporates friendship and route choice into WPT-Opt+."
      ]
    ],
    "title": "WPT-Opt/WPT-Opt+ vs. baselines and cross-city results",
    "highlight": "In Shenzhen simulations, WPT-Opt+ concentrated per-vehicle charging counts at 14–20, versus 3–30 for the other three methods.",
    "columns": [
      "Comparison",
      "WPT-Opt+",
      "Baseline/ablation result"
    ],
    "rows": [
      [
        "Non-charging waiting time (hourly)",
        "Shortest",
        "WPT-Opt second; Recommend close to Baseline; Baseline highest"
      ],
      [
        "Charger-finding time",
        "Shortest",
        "WPT-Opt second shortest; Recommend worse than Baseline during 04:00–09:00; Baseline up to about 2.5 h"
      ],
      [
        "Per-vehicle charging count range",
        "14–20",
        "3–30 for the other three methods"
      ],
      [
        "Component ablation (non-charging time)",
        "WPT-Opt+ best",
        "NoRoute second; NoFriend worst, with charging time notably longer in >80% of cases"
      ]
    ]
  },
  "top-j": {
    "abstract": "TOP predicts future link density and accident probability from trajectories, then determines density and vehicle speed via a non-cooperative Stackelberg game. The journal version adds two enhancements: measuring vehicle friendship by spatiotemporal similarity of frequent routes and counting friends' appearance probability into density, while incorporating red-light delay, yielding higher speeds and flow in TOP-Advanced.",
    "lead": "On top of trajectory prediction and a Stackelberg game, adds vehicle friendship and red-light delay to estimate future link density more accurately.",
    "name": "TOP 2019",
    "steps": [
      [
        "Identify friendships",
        "Friends are determined by spatiotemporal overlap of frequent routes; intimacy is kept for density estimation."
      ],
      [
        "Include signal delay",
        "Signal timing tables estimate red-light waiting, correcting vehicle arrival times and probabilities at each link."
      ],
      [
        "Accumulate friend density",
        "Appearance probabilities of self and friends are weighted by intimacy and summed to give link density."
      ],
      [
        "Game selects speed",
        "The server offers candidate levels from predicted density; the driver takes the speed maximizing utility."
      ]
    ],
    "title": "Rome / San Francisco 30-day traces: speed and flow changes from vehicle friendship",
    "highlight": "On Rome traces, counting friendship raised the share of vehicles averaging over 45 km/h from about 50% to about 70%.",
    "columns": [
      "Trace and metric",
      "Without friendship",
      "With friendship"
    ],
    "rows": [
      [
        "Rome: share of vehicles averaging > 45 km/h",
        "about 50%",
        "about 70% (max about 60 km/h vs. about 50 km/h)"
      ],
      [
        "San Francisco: share of vehicles averaging > 20 km/h",
        "about 50%",
        "nearly 90% (fewer than 10% of vehicles max about 90 km/h vs. about 50 km/h)"
      ],
      [
        "Rome: share of links with flow > 50 veh/h",
        "about 50%",
        "about 90%"
      ],
      [
        "San Francisco: share of links with flow > 40 veh/h",
        "about 50%",
        "about 70%"
      ]
    ]
  },
  "mobilecopy-j": {
    "abstract": "Correlated node failures can wipe out all replicas of a file at once. MobileCopy targets community-based file sharing: replica counts follow popularity, candidate holders are restricted to a limited group set, copies are competed for by node encounter capability, searches are ranked by node mobility throughput, and a distributed hash table indexes replicas, raising data availability and search efficiency.",
    "lead": "Restricting replica holders to groups, then competing for replicas by encounter capability and ranking searches by mobility throughput, lowers total-loss probability and improves search efficiency.",
    "name": "MobileCopy 2021",
    "steps": [
      [
        "Measure community roles",
        "Community heads aggregate file and replica information while messengers relay across communities; measured counts of both roles stayed stable over time."
      ],
      [
        "Popularity and grouping",
        "Replica count follows popularity; nodes are split into Ng groups of M+t each and replicas are drawn from one group only."
      ],
      [
        "Capability contest",
        "Information entropy of contact frequency measures node service capability; files compete for the best-matching group by popularity priority."
      ],
      [
        "DHT throughput ranking",
        "Replica locations are hashed into communities; search iteratively updates and ranks reachable communities by node mobility throughput."
      ]
    ],
    "title": "Measured gains from enabling each component on DART/DNET",
    "highlight": "On DNET traces, accounting for file popularity raised the share of nodes with request success above 90% from about 30% to about 70%.",
    "columns": [
      "Scenario and metric",
      "Disabled",
      "Enabled"
    ],
    "rows": [
      [
        "Contest allocation: share of nodes with request success >80% (DART)",
        "about 30%",
        "50%"
      ],
      [
        "File popularity: share of nodes with request success >90% (DNET)",
        "about 30%",
        "about 70%"
      ],
      [
        "Mobility throughput: share of nodes with request success >80% (DNET)",
        "80%",
        "over 90%"
      ]
    ]
  },
  "mobit-j": {
    "abstract": "MobiT distributes initial trajectory management across service vehicles and roadside units and updates arrival times using per-link time-varying congestion states; when trajectories are insufficient, frequent routes and friendship guide forwarding so packets reach the roadside unit to await the vehicle. The journal version adds communication-range analysis and a real campus prototype, with better success rate and delay than STDFS and R3.",
    "lead": "Distributed collection of initial trajectories plus time-varying congestion correction of arrival times, then packets are sent early to an RSU to await the vehicle using trajectories or long-term mobility.",
    "name": "MobiT 2018",
    "steps": [
      [
        "Collect trajectories",
        "Each vehicle reports its initial trajectory once; service vehicles and RSUs collect and exchange them."
      ],
      [
        "Estimate congestion delay",
        "Current link density indexes time-varying congestion state and delay tables to update delay at each trajectory position."
      ],
      [
        "Mine long-term patterns",
        "Frequent-route probability and spatiotemporal overlap identify friends, guiding forwarding when trajectories are missing."
      ],
      [
        "Schedule forwarding paths",
        "Paths in the encounter graph delivering the packet to the RSU before the destination vehicle are filtered and the shortest chosen."
      ]
    ],
    "title": "Campus field test · 4 vehicles, 1 roadside unit, TTL > 13 min",
    "highlight": "In the campus test, with packet lifetime above 13 minutes, MobiT reached about 75% delivery success, STDFS about 58%, and R3 about 20%.",
    "columns": [
      "Method",
      "Delivery success rate"
    ],
    "rows": [
      [
        "MobiT",
        "about 75%"
      ],
      [
        "STDFS",
        "about 58%"
      ],
      [
        "R3",
        "about 20%"
      ]
    ]
  },
  "tsearch-j": {
    "abstract": "Node search in delay-tolerant networks struggles to combine low latency with high success. TSearch uses the target's latest encounter records, friends' encounter records, preferred places, and additional location information inferred from the relationship graph to move the locating node directly toward the target; anchors, messengers, and optional piggybacking give information global reachability, outperforming existing methods on real traces and in field experiments.",
    "lead": "Beyond encounter records, friend records, and preferred places, adds location information inferred from the relationship graph to cover gaps in direct search.",
    "name": "TSearch 2016",
    "steps": [
      [
        "Record encounter locations",
        "On meeting, a node creates encounter records with location and time for neighbors and deletes expired records by TTL."
      ],
      [
        "Anchor–messenger relay",
        "Subregion anchors collect latest records plus friend and preference information; messengers sync across neighboring anchors, with optional piggybacking."
      ],
      [
        "Tiered target search",
        "Search runs through target records, friend records, and most recent preferred places, dispatching agents to search several preferred places at once."
      ],
      [
        "Exploit relationship graph",
        "Weights a friend's most frequent places by encounter probability times visit probability; when information is missing, picks places by relationship closeness."
      ]
    ],
    "title": "Quantified gains of TSearch components on DART and DNET",
    "highlight": "On DART traces, enabling the additional information let TS*+ cut TS*'s average search latency by a further 29% (5869 s, about 1.63 h).",
    "columns": [
      "Metric",
      "DART traces",
      "DNET traces"
    ],
    "rows": [
      [
        "Average search-latency reduction of TS*+ vs. TS*",
        "29% (5869 s)",
        "21% (708 s)"
      ],
      [
        "Average search-latency reduction of TS* vs. TS",
        "30% (5900 s)",
        "20% (651 s)"
      ],
      [
        "Average transmission-overhead reduction of TS vs. TS*",
        "74% (2047 packets)",
        "78% (5603 packets)"
      ],
      [
        "Peak info entries per node / actual average memory",
        "210 entries / about 8.4 KB",
        "50 entries / about 2 KB"
      ]
    ]
  },
  "cacc": {
    "abstract": "This paper systematically reviews connected cooperative adaptive cruise control (CACC) across communication, driver characteristics, and control: it surveys VANET/VDTN routing and congestion-control protocols, analyzes driver acceptance, workload, and car-following and lane-changing behavior, discusses longitudinal dynamics, spacing policies, and platoon stability control, and identifies challenges to real deployment.",
    "lead": "Reviews CACC along three dimensions — communication, driver, and control — and distills the key bottlenecks to real-road deployment.",
    "name": "CACC Review 2016",
    "steps": [
      [
        "Communication protocols",
        "Compares applicability of VANET routing and VDTN unicast, multicast, broadcast, and congestion-control protocols."
      ],
      [
        "Driver characteristics",
        "Summarizes driver effects on CACC via acceptance, workload and distraction, and car-following and lane-changing behavior."
      ],
      [
        "Longitudinal control",
        "Gives speed-dependent spacing policies and longitudinal dynamics models, surveying ACC feedback plus feedforward control."
      ],
      [
        "Platoon stability analysis",
        "Analyzes platoon stability with transfer-function criteria and discusses delay, packet loss, and driver effects on control."
      ]
    ],
    "title": "Key CACC performance evidence collected in the review",
    "highlight": "Studies cited in the review show that with full fleet CACC penetration, freeway single-lane capacity can exceed 4,200 vehicles per hour.",
    "columns": [
      "Metric / scenario",
      "CACC result",
      "Baseline / condition"
    ],
    "rows": [
      [
        "Freeway capacity (100% CACC penetration)",
        "over 4,200 veh/h/ln",
        "about 2,000 veh/h/ln with manual driving"
      ],
      [
        "Fuel use and emissions on signalized corridors",
        "reduced by more than 1/3",
        "Park et al. simulated signalized corridors"
      ],
      [
        "Real-vehicle platoon headway",
        "can be below 0.5 s",
        "with optimal wireless connectivity; 1–2 s recommended for manual fallback"
      ],
      [
        "Driver acceptance of car-following gap",
        "55% of drivers adopt 0.55 s",
        "still felt acceptable while following a lead vehicle"
      ]
    ]
  },
  "filesearch": {
    "abstract": "For file search in delay-tolerant networks, Cont2 mines both node content interests and contact patterns: it partitions nodes into communities by shared interest, records content summaries and multi-hop contact frequency to each community in a neighbor table, and forwards requests toward target communities and file holders, with optional subcommunity and parallel-forwarding extensions that raise hit rate and reduce overhead.",
    "lead": "Groups nodes with shared interests into communities and uses content summaries plus community contact frequency to guide file-request forwarding.",
    "name": "Cont2 2016",
    "steps": [
      [
        "Build interest communities",
        "Nodes join one of 7 community types by shared interest, register to obtain a community ID, and share content."
      ],
      [
        "Build neighbor table",
        "Maintains neighbor table, content summaries, and community contact table, updating multi-hop contact frequency per Eqs. (1)(2)."
      ],
      [
        "Content and contact search",
        "Within a community, content similarity picks a temporary target; across communities, requests go to the highest-contact-frequency community."
      ],
      [
        "Advanced search extensions",
        "Constructs contact subcommunities and forwards by liveness; when no suitable relay exists, replicates the request for parallel forwarding."
      ]
    ],
    "title": "Performance of four file-search methods on the GENI testbed (Table 5)",
    "highlight": "On the 400-node GENI testbed, Cont2 reached a 0.696 hit rate with fewer than one-third the total messages of Epidemic.",
    "columns": [
      "Method",
      "Hit rate",
      "Average delay (s)",
      "Maintenance overhead",
      "Total overhead"
    ],
    "rows": [
      [
        "Cont2",
        "0.696",
        "142,892.8",
        "231,918",
        "269,917"
      ],
      [
        "MOPS",
        "0.625",
        "161,070.0",
        "311,302",
        "328,266"
      ],
      [
        "PDI+DIS",
        "0.508",
        "7,562.5",
        "301,918",
        "361,506"
      ],
      [
        "Epidemic",
        "0.8745",
        "15,230.1",
        "676,685",
        "867,939"
      ]
    ]
  },
  "dsearching": {
    "abstract": "DSearching targets distributed node search in DTNs: it partitions an area into subregions, has nodes generate visit records on entering a subregion and distribute them to likely residents, and stores long-term mobility pattern tables in distributed form on each subregion's resident nodes; locators trace the target along visit-record chains and recover gaps via mobility patterns and neighborhoods, requiring no infrastructure.",
    "lead": "Distributed short-term visit records and long-term mobility patterns in road-network subregions let locators trace a target along mobility chains without infrastructure.",
    "name": "DSearching 2016",
    "steps": [
      [
        "Subregions and MPT",
        "Partitions the network into subregions, merges overly small ones, and builds mobility pattern tables from stay and transition probabilities."
      ],
      [
        "Distribute and store info",
        "Nodes generate visit records and distribute them to nodes likely to stay in the previous subregion; MPT rows are hosted in distributed fashion."
      ],
      [
        "Chain-based search",
        "The locator first searches the residence subregion, then follows the record chain; on gaps it recovers records via neighborhood and MPT."
      ],
      [
        "Schedule correlation",
        "Improves MPT using previous-hop transition correlation and uses schedule regularity tables to reach the target place directly in matching periods."
      ]
    ],
    "title": "Search performance under different locator TTLs in a real campus setting (Table 7)",
    "highlight": "In the campus test, extending locator lifetime from 20 to 70 minutes raised search success rate from 0.62 to 0.93.",
    "columns": [
      "TTL (min)",
      "Success rate",
      "Average delay (min)",
      "Average path length",
      "Average node memory (units)"
    ],
    "rows": [
      [
        "20",
        "0.62",
        "7.6",
        "1.4",
        "5"
      ],
      [
        "40",
        "0.83",
        "10.8",
        "2.0",
        "5"
      ],
      [
        "60",
        "0.89",
        "13.8",
        "2.6",
        "5"
      ],
      [
        "70",
        "0.93",
        "17.6",
        "3.1",
        "5"
      ]
    ]
  },
  "multicent": {
    "abstract": "Multicent addresses selfish DTN nodes that forward and store without following routing priority: it models forwarding and storage as a game, allocating credit in proportion to packet utility gain so profit-seeking nodes still follow strategies achieving minimum average delay and maximum hit rate, and supports QoS tuning per source, destination, or node pair.",
    "lead": "Models forwarding and storage after node encounters as a game, paying credit proportional to utility gain to induce selfish nodes to follow routing policies.",
    "name": "Multicent 2015",
    "steps": [
      [
        "Performance utilities",
        "Exponential distributions estimate residual delay and delivery probability, defining packet utility for different routing objectives."
      ],
      [
        "Forwarding game modeling",
        "Each interaction between two nodes is modeled as a forward/store strategy game; Nash equilibria are analyzed with payoff matrices."
      ],
      [
        "Payoff settlement",
        "Forwards are rewarded by utility gain and stores by packet utility; an offline virtual bank settles credit."
      ],
      [
        "Tunable QoS",
        "Adjusting payoff functions for specific sources, destinations, or node pairs raises or lowers their forwarding and storage priority."
      ]
    ],
    "title": "Measured performance of Multicent on Haggle and MIT Reality traces",
    "highlight": "On the MIT Reality dataset, enabling the QoS enhancement (raising α and β by 150%) raised target packet hit rate by 18% and lowered average delay by about 3%.",
    "columns": [
      "Dataset",
      "Comparison / mode",
      "Hit rate",
      "Delay",
      "Quantitative note"
    ],
    "rows": [
      [
        "Haggle (98 nodes, 10% selfish)",
        "Multicent / Mobicent / RAPID",
        "Multicent > Mobicent > RAPID",
        "Multicent < Mobicent < RAPID",
        "cooperation incentives best on both metrics (Fig. 2)"
      ],
      [
        "MIT Reality (97 nodes, 10% selfish)",
        "Multicent / Mobicent / RAPID",
        "Multicent > Mobicent > RAPID",
        "Multicent < Mobicent < RAPID",
        "consistent with Haggle (Fig. 2)"
      ],
      [
        "MIT Reality",
        "QoS enhancement (α, β raised by 150%)",
        "up 18%",
        "down about 3%",
        "all three modes — Source/Destination/Pair — effective"
      ],
      [
        "Haggle / MIT Reality",
        "MinDelayW, MaxHitRate (with TTL)",
        "—",
        "max delay about 4×10^4 s / 3×10^5 s",
        "TTL caps maximum delay"
      ]
    ]
  }
};
