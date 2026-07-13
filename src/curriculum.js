export const phases = [
  { id: 'launch', label: 'Launchpad', weeks: 'Weeks 1–4', note: 'Programming, Linux, discrete math' },
  { id: 'systems', label: 'Systems core', weeks: 'Weeks 5–10', note: 'OS, networking, databases' },
  { id: 'platform', label: 'Platform', weeks: 'Weeks 11–16', note: 'AWS, containers, Kubernetes' },
  { id: 'interview', label: 'Interview loop', weeks: 'Weeks 17–24', note: 'DSA, design, projects' },
]

export const topics = [
  {
    id: 'engineering',
    phase: 'launch',
    title: 'Software engineering craft',
    short: 'Move from SQL scripts to production code: Git, APIs, tests, debugging, and one primary language.',
    time: '8–10 hrs',
    accent: 'mint',
    visual: ['idea', 'repository', 'test', 'deploy'],
    concept: 'A feature is a small change that travels through version control, automated checks, review, and a safe release.',
    dbaBridge: 'You already think in safe change windows, rollback plans, and evidence. Transfer that operational discipline to code reviews, test coverage, and observability.',
    lessons: [
      {
        title: 'Pick a language and build a loop',
        summary: 'Choose one interview language (Java, Python, or C++) and use it consistently for DSA. Python is a fast on-ramp; Java is common in large backend systems.',
        bullets: ['Use functions, types/data structures, exceptions, modules, and package management before chasing frameworks.', 'Write one tiny command-line program daily: parse input, transform it, print a result.', 'Read stack traces top-down: exception, failing line, input that triggered it.'],
        code: 'def normalize(email):\n    return email.strip().lower()'
      },
      {
        title: 'Git, tests, and reviewable changes',
        summary: 'A production change should be small enough to understand, test, review, revert, and observe.',
        bullets: ['Branch → commit an intentional unit → open a clear pull request → review → merge.', 'Prefer a behavior-focused test name: test_retries_transient_database_error.', 'Separate refactors from behavior changes so reviewers can reason about risk.'],
        code: 'git switch -c add-retry\ngit add .\ngit commit -m "Retry transient database failures"'
      },
      {
        title: 'HTTP APIs and operational thinking',
        summary: 'An API is a contract: a request produces a response with a status, body, latency, and observable side effects.',
        bullets: ['Know request method, path, headers, status code, JSON body, pagination, idempotency, and timeouts.', 'Log correlation IDs and measure error rate, latency, traffic, and saturation.', 'Model failure paths first: invalid input, timeout, duplicate request, partial dependency outage.'],
        code: 'POST /orders\nIdempotency-Key: 7f2...\n→ 201 Created'
      }
    ],
    quiz: { prompt: 'Which change is easiest to review and safely roll back?', choices: ['A large mixed refactor and feature', 'A small behavior-focused pull request with tests', 'A production hotfix with no commit'], answer: 1, why: 'Small, focused changes make intent, tests, and rollback paths clear.' },
    video: { id: '8mAITcNt710', title: 'Computer Science fundamentals — CS50', author: 'freeCodeCamp / Harvard CS50' }
  },
  {
    id: 'math',
    phase: 'launch',
    title: 'Math for engineers',
    short: 'The practical discrete math behind algorithms, probability, sizing, and performance trade-offs.',
    time: '6–8 hrs',
    accent: 'gold',
    visual: ['input n', 'log n', 'n', 'n²'],
    concept: 'Math is a compact language for growth, uncertainty, and constraints—not a separate hurdle from engineering.',
    dbaBridge: 'Cardinality estimates, selectivity, and storage growth already use this muscle. Make the model explicit and reusable.',
    lessons: [
      {
        title: 'Growth rates and logarithms',
        summary: 'Big-O compares how work grows as input grows. Constants matter in production; the growth class dominates at scale.',
        bullets: ['Binary search halves the search space: O(log n).', 'A single scan is O(n); nested independent scans are often O(n²).', 'Use amortized thinking for dynamic arrays: occasional resize, cheap average append.'],
        code: 'n = 1,000,000\nlog₂(n) ≈ 20\n√n = 1,000'
      },
      {
        title: 'Sets, graphs, and invariants',
        summary: 'Sets model membership and uniqueness; graphs model dependencies, routes, and states; invariants are truths your code preserves.',
        bullets: ['Use a hash set when membership must be close to constant time.', 'A graph is vertices plus edges—directed edges matter for dependencies.', 'State an invariant before coding: “everything left of i is sorted.”'],
        code: 'visited = set()\nfor neighbor in graph[node]:\n    if neighbor not in visited: ...'
      },
      {
        title: 'Probability and estimation',
        summary: 'Use expected value for average load, percentiles for user experience, and back-of-the-envelope estimates to test ideas early.',
        bullets: ['Expected requests/sec = daily requests ÷ 86,400.', 'p99 means 99% of requests complete no slower than that threshold.', 'Keep units visible: bytes, milliseconds, QPS, GB/day.'],
        code: '10M requests/day ÷ 86,400\n≈ 116 average requests/sec'
      }
    ],
    quiz: { prompt: 'Why is O(log n) powerful for search?', choices: ['It checks every item', 'It repeatedly removes a large fraction of the remaining candidates', 'It uses no memory'], answer: 1, why: 'Halving the remaining range means a million items need only about 20 decisions.' },
    video: { id: '8hly31xKli0', title: 'Algorithms and Data Structures — foundations', author: 'freeCodeCamp' }
  },
  {
    id: 'os',
    phase: 'systems',
    title: 'Operating systems',
    short: 'Processes, threads, memory, storage, scheduling, synchronization, and the Linux model underneath servers.',
    time: '10–12 hrs',
    accent: 'violet',
    visual: ['process', 'scheduler', 'CPU', 'I/O'],
    concept: 'The OS multiplexes finite CPU, memory, storage, and network resources while trying to isolate programs from one another.',
    dbaBridge: 'Connect wait events and query latency to CPU scheduling, page cache, disk I/O, locks, and context switches.',
    lessons: [
      {
        title: 'Processes, threads, and scheduling',
        summary: 'A process owns an address space and resources; threads execute within it and share memory. The scheduler time-slices runnable work.',
        bullets: ['Context switches improve fairness but cost CPU cache locality.', 'CPU-bound work competes for cores; I/O-bound work spends time waiting.', 'Use a worker pool to bound concurrent work instead of creating unlimited threads.'],
        code: 'process: address space + file handles\nthread: execution path inside a process'
      },
      {
        title: 'Virtual memory and the page cache',
        summary: 'Virtual memory gives each process an address space. The OS maps pages to RAM and may use disk when memory is pressured.',
        bullets: ['A page fault occurs when a referenced page is not resident in RAM.', 'The page cache keeps recently read file blocks in memory.', 'Memory pressure and swapping can turn a latency problem into an outage.'],
        code: 'virtual address → page table → RAM page\n                    ↘ disk on fault'
      },
      {
        title: 'Files, I/O, and synchronization',
        summary: 'Files are byte streams addressed by descriptors. Concurrent code needs explicit ownership and coordination.',
        bullets: ['Buffered writes may return before data reaches durable storage.', 'Mutexes protect shared state; queues coordinate work; deadlocks need a cycle.', 'Measure queue depth, I/O wait, and file descriptor use under load.'],
        code: 'lock(A) → lock(B)\nlock(B) → waits for A\n= possible deadlock'
      }
    ],
    quiz: { prompt: 'What does a thread share with sibling threads in the same process?', choices: ['Its own separate virtual address space', 'The process memory and open resources', 'A dedicated CPU core'], answer: 1, why: 'Threads share the process address space and resources; their execution stacks are separate.' },
    video: { id: '8mAITcNt710', title: 'CS foundations: processes and memory', author: 'Harvard CS50' }
  },
  {
    id: 'networking',
    phase: 'systems',
    title: 'Computer networks',
    short: 'DNS, IP, TCP, TLS, HTTP, load balancing, retries, and the packet journey behind every API request.',
    time: '8–10 hrs',
    accent: 'blue',
    visual: ['DNS', 'TCP + TLS', 'load balancer', 'service'],
    concept: 'A request crosses independently failing layers. Good systems make the protocol, timeout, retry, and ownership of each boundary clear.',
    dbaBridge: 'Database connections are networked programs: handshake costs, pooling, packet loss, timeouts, and retry safety all affect queries.',
    lessons: [
      {
        title: 'The request journey',
        summary: 'A client resolves a name, establishes a transport connection, negotiates TLS, then sends an HTTP request to a service.',
        bullets: ['DNS maps a name to an address and is cached by TTL.', 'TCP gives ordered, reliable byte streams; it is not message-aware.', 'TLS authenticates the server and encrypts traffic in transit.'],
        code: 'browser → DNS → TCP handshake → TLS → HTTP request'
      },
      {
        title: 'HTTP semantics and connection handling',
        summary: 'HTTP gives requests meaning through methods, status codes, headers, and cache directives.',
        bullets: ['GET should be safe; PUT is idempotent by definition; POST often needs an idempotency key.', 'Use deadlines, not unbounded waits.', 'Connection pools cap concurrent sockets and prevent resource exhaustion.'],
        code: 'timeout = connect budget + read budget\nretry only if operation is safe'
      },
      {
        title: 'Failure, load balancing, and observability',
        summary: 'Networks fail partially and slowly. Design for dropped packets, stale DNS, overloaded dependencies, and uneven traffic.',
        bullets: ['Load balancers spread traffic and remove unhealthy targets.', 'Retries can amplify overload; use backoff, jitter, and budgets.', 'Trace a request with one correlation ID across every hop.'],
        code: 'retry delay = random(0, base × 2^attempt)'
      }
    ],
    quiz: { prompt: 'Why must a client use a timeout even when TCP is reliable?', choices: ['TCP makes servers faster', 'A remote dependency can be slow or unreachable indefinitely', 'Timeouts encrypt traffic'], answer: 1, why: 'Reliability does not guarantee a prompt response; timeouts bound resource use and failure detection.' },
    video: { id: '8mAITcNt710', title: 'Networking and web foundations', author: 'Harvard CS50' }
  },
  {
    id: 'dbms',
    phase: 'systems',
    title: 'DBMS internals',
    short: 'Storage engines, indexes, transactions, isolation, locks, recovery, replication, and the logic beneath reliable data.',
    time: '10–12 hrs',
    accent: 'coral',
    visual: ['SQL', 'planner', 'buffer pool', 'WAL + pages'],
    concept: 'A DBMS turns declarative queries into physical operations while preserving correctness through concurrency control and recovery.',
    dbaBridge: 'This is your unfair advantage. Upgrade from tuning individual queries to explaining cross-layer behavior: model → plan → I/O → concurrency → replication.',
    lessons: [
      {
        title: 'Storage and indexes',
        summary: 'Tables are pages on storage. Indexes trade write and space cost for faster access paths.',
        bullets: ['B-tree indexes support ordered lookups and ranges; hash indexes target equality.', 'A composite index is ordered by its leading columns.', 'The buffer pool/page cache makes physical locality a performance concern.'],
        code: 'INDEX (tenant_id, created_at)\nworks well for tenant filter + time range'
      },
      {
        title: 'Transactions and isolation',
        summary: 'A transaction groups reads and writes. Isolation defines which concurrent effects a transaction may observe.',
        bullets: ['Know lost update, dirty read, non-repeatable read, and phantom.', 'MVCC gives readers a snapshot while writers create new versions.', 'Choose isolation from correctness needs, not habit; test the conflict path.'],
        code: 'BEGIN;\nUPDATE inventory SET available = available - 1\nWHERE sku = $1 AND available > 0;\nCOMMIT;'
      },
      {
        title: 'WAL, recovery, and replication',
        summary: 'Write-ahead logging records intent before modified data pages are durable, enabling crash recovery and replication streams.',
        bullets: ['Durability depends on the log flush policy and storage guarantees.', 'Replicas create lag; reads from them may be stale.', 'Backups are not proven until restore is rehearsed.'],
        code: 'change → WAL flush → data page later\n           ↘ replica replays log'
      }
    ],
    quiz: { prompt: 'What is the main trade-off of adding an index?', choices: ['Reads may get faster but writes and storage cost increase', 'Transactions become impossible', 'Rows become encrypted'], answer: 0, why: 'Indexes are extra structures maintained on change; they can speed selected access paths at a write and space cost.' },
    video: { id: '8mAITcNt710', title: 'Databases and data structures primer', author: 'Harvard CS50' }
  },
  {
    id: 'sql-postgres',
    phase: 'systems',
    title: 'SQL & PostgreSQL',
    short: 'Advanced SQL plus PostgreSQL architecture, query plans, schema design, locking, maintenance, and production diagnostics.',
    time: '8–10 hrs',
    accent: 'coral',
    visual: ['schema', 'EXPLAIN', 'plan node', 'rows'],
    concept: 'SQL states what you want; the planner chooses a physical route. Reliable Postgres work joins data modeling, plans, statistics, and operational hygiene.',
    dbaBridge: 'Turn current DBA depth into software design judgment: make migrations safe, expose data contracts, and help teams understand latency and consistency.',
    lessons: [
      {
        title: 'Express data questions clearly',
        summary: 'Compose joins, aggregations, window functions, CTEs, and constraints so the query states the business rule precisely.',
        bullets: ['Use window functions for ranking and running values without collapsing rows.', 'Make cardinality explicit: one-to-one, one-to-many, many-to-many.', 'Constraints are executable documentation: primary key, unique, foreign key, check.'],
        code: 'SELECT account_id,\n  row_number() OVER (PARTITION BY account_id ORDER BY created_at DESC) AS rn\nFROM events;'
      },
      {
        title: 'Read EXPLAIN as a story',
        summary: 'Start with row estimate error, then locate the expensive node, its loop count, and its input size before reacting to a plan label.',
        bullets: ['Compare estimated vs actual rows: stale statistics can mislead the plan.', 'Multiply node work by loops; inspect sort/hash memory and spills.', 'A sequential scan can be correct when the query needs a large fraction of a table.'],
        code: 'EXPLAIN (ANALYZE, BUFFERS)\nSELECT ...;'
      },
      {
        title: 'Operate Postgres as an application dependency',
        summary: 'Healthy applications use bounded pools, compatible migrations, observability, and restoration drills.',
        bullets: ['Use expand → backfill → switch reads/writes → contract for risky schema changes.', 'Keep transactions short; idle transactions hold snapshots and locks.', 'Monitor connection saturation, replication lag, long queries, bloat, and backup restore time.'],
        code: 'ALTER TABLE orders ADD COLUMN status text;\n-- deploy code tolerant of NULL before backfill'
      }
    ],
    quiz: { prompt: 'Which first step is most useful when a Postgres query becomes slow?', choices: ['Add random indexes', 'Inspect actual plan, row estimates, and buffer activity', 'Restart the server'], answer: 1, why: 'EXPLAIN ANALYZE with buffers tells you what was actually executed before you choose a remedy.' },
    video: { id: '8mAITcNt710', title: 'SQL and database concepts', author: 'Harvard CS50' }
  },
  {
    id: 'aws',
    phase: 'platform',
    title: 'AWS foundations',
    short: 'Identity, VPC networking, compute, storage, databases, observability, security, and cost-aware system choices.',
    time: '10–12 hrs',
    accent: 'gold',
    visual: ['route 53', 'VPC', 'compute', 'data'],
    concept: 'AWS provides composable building blocks. Architecture is choosing boundaries and managed services that fit reliability, security, latency, and cost constraints.',
    dbaBridge: 'Data durability, backup, permissions, and cost already matter to you. Expand the boundary outward to networking, identity, compute, and failure domains.',
    lessons: [
      {
        title: 'Identity and network first',
        summary: 'Every AWS design begins with least-privilege identity and an explicit network path.',
        bullets: ['IAM policies grant actions on resources; roles give workloads temporary credentials.', 'A VPC contains subnets, route tables, security groups, and network ACLs.', 'Place private workloads in private subnets; expose only a controlled edge.'],
        code: 'internet → ALB (public subnet)\n         → app (private subnet)\n         → DB (private subnet)'
      },
      {
        title: 'Choose compute and data services',
        summary: 'EC2 gives VM control, ECS/EKS run containers, Lambda runs event functions. S3 stores objects; RDS manages relational databases.',
        bullets: ['Choose managed services when their constraints match the problem.', 'Separate stateless compute from durable data.', 'Know regional vs availability-zone scope before claiming high availability.'],
        code: 'uploads → S3\nAPI → ECS/Lambda\ntransactions → RDS PostgreSQL'
      },
      {
        title: 'Operate securely and economically',
        summary: 'Cloud reliability is measured through logs, metrics, traces, alarms, backup recovery, and cost visibility.',
        bullets: ['Tag resources by owner, environment, and cost center.', 'Set budgets and alerts before experimenting with billable resources.', 'Treat infrastructure as versioned code and review it like application code.'],
        code: 'alerts: errors, latency, saturation, cost\nrunbook: detect → mitigate → learn'
      }
    ],
    quiz: { prompt: 'What is the primary reason to use an IAM role for an application?', choices: ['It makes the application run faster', 'It provides scoped temporary credentials instead of embedded secrets', 'It replaces a VPC'], answer: 1, why: 'Roles let AWS issue temporary credentials with least privilege, avoiding long-lived access keys in code.' },
    video: { id: '8mAITcNt710', title: 'Cloud prerequisite: computer science foundations', author: 'Harvard CS50' }
  },
  {
    id: 'docker',
    phase: 'platform',
    title: 'Docker',
    short: 'Images, containers, layers, registries, networks, volumes, Compose, debugging, and secure repeatable builds.',
    time: '6–8 hrs',
    accent: 'blue',
    visual: ['Dockerfile', 'image', 'container', 'registry'],
    concept: 'An image is an immutable package recipe; a container is a configured, isolated running instance. State must live outside the disposable container.',
    dbaBridge: 'Treat a database container as a development tool, not the whole durability plan. Volumes, backup, replication, and upgrade paths still matter.',
    lessons: [
      {
        title: 'Images, layers, and containers',
        summary: 'Docker builds an image from instructions. Running that image creates one or more container instances with configuration and writable state.',
        bullets: ['Order Dockerfile steps so stable dependencies build before frequently changed application code.', 'Use small, trusted base images and pin important versions.', 'Containers are processes with namespaces and cgroup resource constraints—not virtual machines.'],
        code: 'FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .'
      },
      {
        title: 'Networks, ports, and volumes',
        summary: 'Containers communicate over networks; published ports bridge host to container; volumes persist data beyond a container lifecycle.',
        bullets: ['A container port is not reachable from the host until it is published.', 'Use service names for Compose internal DNS, not changing IPs.', 'Mount only the persistent data you need; secrets need a safer delivery route.'],
        code: 'docker run -p 8080:3000 app\ndocker run -v pgdata:/var/lib/postgresql/data postgres'
      },
      {
        title: 'Build for production and debug deliberately',
        summary: 'Production images should be small, reproducible, non-root when practical, and observable.',
        bullets: ['Use multi-stage builds to exclude build tooling from runtime images.', 'Inspect logs, environment, process list, network, and resource use before guessing.', 'Do not bake credentials or mutable configuration into an image.'],
        code: 'docker logs -f api\ndocker exec -it api sh\ndocker inspect api'
      }
    ],
    quiz: { prompt: 'Where should durable database data live in a containerized setup?', choices: ['Only in the container writable layer', 'In a persistent volume or managed database storage', 'Inside the Dockerfile'], answer: 1, why: 'A container can be replaced at any time; durable data must outlive that instance.' },
    video: { id: '3c-iBn73dDE', title: 'Docker tutorial for beginners', author: 'TechWorld with Nana' }
  },
  {
    id: 'kubernetes',
    phase: 'platform',
    title: 'Kubernetes',
    short: 'Pods, Deployments, Services, Ingress, configuration, storage, health checks, rollout safety, and cluster-level trade-offs.',
    time: '10–12 hrs',
    accent: 'violet',
    visual: ['deployment', 'replica set', 'pods', 'service'],
    concept: 'Kubernetes continuously reconciles desired state with actual cluster state. You declare the target; controllers work to make it true.',
    dbaBridge: 'Stateful data needs special care: persistent volumes, topology, backups, replication, and disaster recovery—not just a YAML manifest.',
    lessons: [
      {
        title: 'The core objects',
        summary: 'A Pod runs one or more tightly coupled containers. A Deployment manages replicas; a Service gives them a stable network identity.',
        bullets: ['Pods are replaceable; do not treat their IP or local filesystem as durable.', 'Deployments roll out stateless applications through ReplicaSets.', 'Services select pods by labels and load balance requests.'],
        code: 'Deployment → ReplicaSet → Pods\nService ─────────────→ selected Pods'
      },
      {
        title: 'Configuration, health, and rollouts',
        summary: 'Separate configuration and secrets from images, then define what “healthy” means before releasing.',
        bullets: ['Readiness decides whether a pod gets traffic; liveness decides when to restart it.', 'Requests help scheduling; limits bound resource use but can create throttling/OOM failure modes.', 'Use rolling updates with a clear rollback signal and deployment history.'],
        code: 'readinessProbe: GET /ready\nresources:\n  requests: { cpu: "100m", memory: "128Mi" }'
      },
      {
        title: 'Stateful workloads and operations',
        summary: 'Use a StatefulSet only when each replica needs a stable identity or storage; prefer managed data services when they fit.',
        bullets: ['A PersistentVolumeClaim requests storage independently of a Pod.', 'Understand namespace, RBAC, network policy, ingress, and secret delivery.', 'Debug in order: desired state → events → pod status → logs → network/service → resource pressure.'],
        code: 'kubectl get deploy,pods,svc\nkubectl describe pod <name>\nkubectl logs <name>'
      }
    ],
    quiz: { prompt: 'What does a Kubernetes Deployment primarily manage?', choices: ['Individual database rows', 'A desired set of stateless Pod replicas and safe updates', 'A cloud account'], answer: 1, why: 'Deployments express and reconcile the desired pod template and replica count for stateless workloads.' },
    video: { id: 'X48VuDVv0do', title: 'Kubernetes tutorial for beginners', author: 'TechWorld with Nana' }
  },
  {
    id: 'system-design',
    phase: 'interview',
    title: 'System design',
    short: 'Requirements, estimation, APIs, data models, caching, queues, consistency, reliability, and explaining trade-offs under interview pressure.',
    time: '12–14 hrs',
    accent: 'mint',
    visual: ['clients', 'edge + cache', 'services', 'data + queue'],
    concept: 'System design is constraint management. State requirements, estimate load, choose a simple baseline, then evolve it where the evidence says it breaks.',
    dbaBridge: 'Your experience with consistency, schemas, locking, replication, and recovery makes you credible in the part many candidates hand-wave: durable state.',
    lessons: [
      {
        title: 'A repeatable interview frame',
        summary: 'Drive the conversation with requirements and constraints before drawing boxes.',
        bullets: ['Clarify users, core flows, scale, latency, availability, consistency, privacy, and cost.', 'Estimate traffic, storage, bandwidth, and peak-to-average ratio with explicit assumptions.', 'Present a simple end-to-end path, then deepen only the bottlenecks.'],
        code: 'requirements → estimates → API/data model\n→ baseline → bottlenecks → trade-offs'
      },
      {
        title: 'Data, caching, and asynchronous work',
        summary: 'Place authoritative state deliberately. Use caches for reusable reads and queues for work that can happen later.',
        bullets: ['Define cache key, TTL, invalidation/refresh path, and stale-data behavior.', 'Queues absorb bursts but demand idempotent consumers and a dead-letter strategy.', 'Partition keys distribute load but make cross-partition work more complex.'],
        code: 'write → primary DB → outbox → queue\nread → cache → database on miss'
      },
      {
        title: 'Reliability and evolution',
        summary: 'Every component has a failure mode. Make degradation, observability, capacity, migrations, and recovery part of the design.',
        bullets: ['Define SLOs and error budgets before optimizing.', 'Use replication for availability, but speak clearly about lag and failover.', 'Explain rollout, backfill, rollback, and incident response—not only steady state.'],
        code: 'SLO: 99.9% successful requests/month\nerror budget ≈ 43.2 minutes'
      }
    ],
    quiz: { prompt: 'What should happen before selecting a database in a system design interview?', choices: ['Choose a fashionable product', 'Clarify requirements and estimate load', 'Draw a microservice for every entity'], answer: 1, why: 'Requirements and scale determine which data properties and operational trade-offs actually matter.' },
    video: { id: '8mAITcNt710', title: 'Computer science foundation for system design', author: 'Harvard CS50' }
  },
  {
    id: 'dsa',
    phase: 'interview',
    title: 'Data structures & algorithms',
    short: 'Patterns for arrays, strings, hash maps, linked lists, trees, graphs, heaps, dynamic programming, recursion, and code-interview communication.',
    time: '14–16 hrs',
    accent: 'blue',
    visual: ['input', 'data structure', 'algorithm', 'answer'],
    concept: 'Interview success is repeatable: understand constraints, select a fitting representation, state invariants, implement cleanly, then test edge cases aloud.',
    dbaBridge: 'Your query-planning instinct is algorithmic thinking: choose an access path, account for input size, and reason about cost before executing.',
    lessons: [
      {
        title: 'The core patterns',
        summary: 'Learn patterns, not isolated problems: two pointers, sliding window, prefix sums, hash lookup, binary search, fast/slow pointers, and intervals.',
        bullets: ['Start from the brute force solution so the optimization has a proof target.', 'State the invariant that remains true after each loop iteration.', 'Use the smallest data structure that makes the key operation fast enough.'],
        code: 'seen = {}\nfor i, value in enumerate(nums):\n    if target - value in seen: return [seen[target - value], i]'
      },
      {
        title: 'Trees, graphs, and heaps',
        summary: 'Traversal is controlled exploration. Choose BFS for shortest unweighted paths and levels; DFS for structure, components, and backtracking.',
        bullets: ['A heap finds the next min/max efficiently; it is not fully sorted.', 'Track visited state in graph traversal to prevent cycles and repeated work.', 'Topological order exists only when a directed dependency graph has no cycle.'],
        code: 'queue = [start]\nwhile queue:\n    node = queue.pop(0)\n    for next in graph[node]: ...'
      },
      {
        title: 'Dynamic programming and interview delivery',
        summary: 'DP stores answers to overlapping subproblems. In interviews, narrate choices, complexity, and tests—not just code.',
        bullets: ['Define state, recurrence, base cases, dependency order, and space reduction.', 'Test empty input, one item, duplicates, extremes, and invalid assumptions.', 'Aim for 2–3 timed problems plus deliberate review per session.'],
        code: 'dp[i] = best answer for prefix ending at i\ndp[i] = max(dp[i-1], dp[i-2] + value[i])'
      }
    ],
    quiz: { prompt: 'Which structure usually gives expected O(1) membership lookup?', choices: ['Hash set', 'Sorted array with a linear scan', 'Linked list'], answer: 0, why: 'Hashing maps a key to a bucket, giving expected constant-time lookup with a good hash and controlled load factor.' },
    video: { id: '8hly31xKli0', title: 'Algorithms and Data Structures', author: 'freeCodeCamp' }
  },
  {
    id: 'interview-project',
    phase: 'interview',
    title: 'Portfolio & interview loop',
    short: 'Turn knowledge into proof: two deployable projects, behavioral stories, mock interviews, and a sustainable weekly cadence.',
    time: '6–8 hrs',
    accent: 'gold',
    visual: ['build', 'measure', 'explain', 'iterate'],
    concept: 'Hiring evidence is concrete: a working system, decisions you can defend, lessons from failures, and examples of how you collaborate.',
    dbaBridge: 'Do not erase your DBA identity. Position it as production data expertise plus new application and systems skills.',
    lessons: [
      {
        title: 'Build two proof projects',
        summary: 'One API/data project and one systems project are enough when they are polished, deployed, tested, and explainable.',
        bullets: ['Project 1: a transactional API with Postgres, migrations, auth, tests, and observability.', 'Project 2: containerized service with a queue/cache, AWS deployment, and a design document.', 'Include architecture, setup, trade-offs, failure modes, and a short demo in the repository.'],
        code: 'README: problem → design → run → test\n       → metrics → known trade-offs'
      },
      {
        title: 'Practice the full interview loop',
        summary: 'Prepare DSA, design, behavioral, and resume stories in parallel so one round does not surprise you.',
        bullets: ['Use STAR: situation, task, action, result; quantify only what you can defend.', 'Practice a 45-minute design aloud and request targeted feedback.', 'Keep a mistake log: trigger, corrected model, new drill, revisit date.'],
        code: 'weekly: 3 DSA sessions + 1 design + 1 project\n        + 1 behavioral recording/review'
      },
      {
        title: 'Use a 24-week cadence',
        summary: 'Consistency beats heroic weekends. Each week should combine learning, recall, application, and feedback.',
        bullets: ['Weeks 1–4: programming, Git, Linux, math foundations.', 'Weeks 5–16: systems, data, cloud, Docker, Kubernetes plus one project.', 'Weeks 17–24: DSA patterns, designs, mocks, resume, and project polish.'],
        code: 'learn → retrieve from memory → build → explain → review'
      }
    ],
    quiz: { prompt: 'What is the strongest portfolio project signal?', choices: ['A long list of technologies with no explanation', 'A deployed, tested project with clear design and trade-off reasoning', 'A copied tutorial with a new color scheme'], answer: 1, why: 'Interviewers need evidence that you can make and explain engineering decisions, not just list tools.' },
    video: { id: '8mAITcNt710', title: 'CS foundations for your first engineering project', author: 'Harvard CS50' }
  }
]

export const sourceNotes = [
  'Concept notes are written for this app and distilled from primary documentation and established CS course material.',
  'Docker: Docker Docs — platform, images, containers, networking, and getting-started guidance.',
  'Kubernetes: Kubernetes documentation — official Kubernetes Basics curriculum.',
  'PostgreSQL: PostgreSQL 18 documentation — tutorial, SQL language, and architectural foundations.',
  'AWS: AWS documentation — cloud overview and service taxonomy.',
  'Videos are embedded from YouTube only when the provider permits playback; paste a different public URL directly in the player at any time.'
]
