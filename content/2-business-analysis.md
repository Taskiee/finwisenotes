=== baccm | Session 10 | Business analysis and the BACCM | Business analysis | The six core concepts, how they depend on each other, and a worked fintech example.
Business analysis enables change by defining needs and recommending solutions that deliver value to stakeholders. The Business Analysis Core Concept Model (BACCM) says every initiative can be tested against six linked concepts. If one is unclear, the initiative is at risk.

## The six core concepts
| Concept | Question to ask | Example: digital KYC at a bank |
|---|---|---|
| **Change** | What are we transforming? | Paper onboarding becomes digital |
| **Need** | What problem or opportunity drives it? | Applicants abandon a slow process |
| **Solution** | What satisfies the need? | Video KYC with automated checks |
| **Stakeholder** | Who is affected or has influence? | Customers, branch staff, compliance, regulator |
| **Value** | What is it worth, and to whom? | Faster conversion, lower cost, better audit trail |
| **Context** | What conditions surround it? | RBI rules, connectivity, competitor apps |

## How the concepts connect
No concept ranks above another. Changing one forces a review of the rest.

::: flow One path through the BACCM
Context | New rules and rivals create pressure
Need | Onboarding is too slow
Stakeholders | Say what matters to each group
Solution | Options are shaped and compared
Change | The organisation moves to the new state
Value | Results are measured, which may reveal a new need
:::

## The six knowledge areas
| Knowledge area | Purpose |
|---|---|
| Planning and Monitoring | Organise the analysis work |
| Elicitation and Collaboration | Draw out and confirm information |
| Requirements Life Cycle Management | Keep requirements useful from start to retirement |
| Strategy Analysis | Define the need and the change strategy |
| Requirements Analysis and Design Definition | Turn needs into designs |
| Solution Evaluation | Check and improve delivered value |

## Requirements types
**Business** (why), **stakeholder** (what each group needs), **solution** (functional and non-functional) and **transition** (temporary needs such as data migration and training).

## How to answer on this topic
**Likely question:** *Apply the BACCM to a bank launching a digital lending product.*

::: outline
Definition | Six interdependent concepts
Framework | Table applying each to the case
Relationships | Show how a change in context alters need and solution
Example | A new disclosure rule changes the solution and adds a stakeholder
Limits | A thinking model, not a method or a schedule
Judgement | Most failures come from starting with the solution
:::

**Conclusion you can adapt:** The BACCM's value lies in the links. It stops a team from building a good solution to the wrong need.

Sources: general
=== ba-planning | Session 11 | Planning, monitoring and stakeholder mapping | Business analysis | Choosing an approach, power–interest mapping, governance and information management.
Planning decides how the analysis will be done, who will be involved and how decisions will be made. Stakeholder engagement deserves the most care, because missed stakeholders cause late and costly changes.

## The five planning tasks
1. **Plan the approach:** predictive or adaptive, and which deliverables.
2. **Plan stakeholder engagement:** who, how and how often.
3. **Plan governance:** who approves and how changes are handled.
4. **Plan information management:** where requirements live and how they are traced.
5. **Identify performance improvements:** measure and improve the work itself.

## Predictive or adaptive?
| | Predictive | Adaptive |
|---|---|---|
| Requirements | Defined early | Evolve in iterations |
| Suits | Core banking migration, regulatory reporting | Mobile app features |
| Change | Formal control | Expected and re-prioritised |
| Risk | Late discovery of a wrong need | Scope drift |

A hybrid suits most financial projects: fixed compliance requirements with iterative user experience.

## Power–interest matrix
::: matrix Digital lending project
Keep satisfied | High power, low interest | Board, regulator
Manage closely | High power, high interest | Head of lending, chief risk officer
Monitor | Low power, low interest | General vendors
Keep informed | Low power, high interest | Borrowers, branch staff
:::

The regulator's position varies. When a new product is under review, it moves to *manage closely*.

## RACI for governance
| Activity | Business analyst | Product owner | Compliance | IT |
|---|---|---|---|---|
| Define requirement | R | A | C | C |
| Approve change | C | A | C | I |
| Build | C | I | I | R/A |

*R responsible, A accountable, C consulted, I informed.* One activity has only one accountable person.

## How to answer on this topic
**Likely question:** *Prepare a stakeholder engagement plan for a UPI-based credit product.*

::: outline
Context | Product, objective and constraints
Identification | List internal and external stakeholders
Analysis | Power–interest matrix
Plan | Method and frequency per group
Governance | RACI and change approval
Risk | Conflicting interests: sales speed versus risk control
Judgement | Early compliance involvement costs less than late redesign
:::

**Conclusion you can adapt:** A stakeholder map is only useful if it changes how you engage each group.

Sources: general
=== elicitation | Session 12 | Elicitation and collaboration | Business analysis | A five-step process, technique selection and how to handle conflicting needs.
Elicitation draws out needs that stakeholders often cannot state clearly. Use more than one technique, because what people say, what they do and what documents record are often different.

## The process
::: flow Elicitation process
Prepare | Set the goal, people and technique
Conduct | Interview, workshop, observe
Confirm | Check for errors and conflicts
Communicate | Share in a form each group understands
Manage collaboration | Keep stakeholders engaged
:::

## Choosing a technique
| Technique | Best for | Weakness | Fintech use |
|---|---|---|---|
| Interview | Individual depth | Slow, open to bias | Chief risk officer's credit policy |
| Workshop | Resolving conflict | Needs skilled facilitation | Sales versus risk on approval rules |
| Observation | Real practice | People change behaviour | Branch onboarding |
| Survey | Large groups | Low depth | Borrower preferences |
| Document analysis | Existing rules | May be out of date | RBI directions |
| Prototyping | Unclear needs | Users fix on looks | App journey |
| Brainstorming | New ideas | Needs filtering | Fraud alert options |
| Data mining | Hidden patterns | Needs clean data | Drop-off points |

## Resolving conflicting requirements
1. Return to the business need both sides share.
2. Separate interests from positions.
3. Use evidence, such as default and drop-off data.
4. Prioritise openly, for example with MoSCoW.
5. Escalate under the agreed governance.

**Example:** sales wants approval in two minutes and risk wants income proof. A tiered design gives instant approval for small loans to existing customers and full checks above a threshold.

## Common pitfalls
Leading questions, listening only to senior voices, skipping confirmation, and recording solutions instead of needs.

## How to answer on this topic
**Likely question:** *Recommend elicitation techniques for a digital insurance claims project.*

::: outline
Goal | Shorter claims time without more fraud
Stakeholders | Policyholders, surveyors, claims staff, regulator
Techniques | Match each group to a method and say why
Conflict | Speed versus fraud control, solved by tiering
Confirmation | Walkthroughs and prototypes
Judgement | Observation plus data mining first, workshops second
:::

**Conclusion you can adapt:** Good elicitation is triangulation. The gap between stated and observed practice is where the real requirement usually lies.

Sources: general
=== requirements-life-cycle | Session 13 | Requirements life cycle and traceability | Business analysis | Trace, maintain, prioritise, assess and approve, with a worked traceability matrix.
Requirements life cycle management keeps requirements accurate and connected to business value from creation to retirement. Traceability is its core, since it shows why each feature exists and what breaks when something changes.

## The five tasks
::: loop
Trace | Link need, requirement, design and test
Maintain | Keep accurate and reusable
Prioritise | Rank by value, risk, cost and urgency
Assess changes | Study the impact before deciding
Approve | Agree through governance
:::

The cycle repeats. It is not a one-way process.

## Requirements traceability matrix
| ID | Business need | Requirement | Design | Test | Priority | Status |
|---|---|---|---|---|---|---|
| R1 | Cut onboarding time | Verify identity digitally | Aadhaar e-KYC API | T1: under 3 minutes | Must | Approved |
| R2 | Reduce fraud | Detect duplicate applicants | Device and PAN match | T2: duplicate rejected | Must | In build |
| R3 | Widen access | Regional-language interface | Language module | T3: five languages | Should | Draft |

*Illustrative example.*

**Forward tracing** checks that every need is built and tested. **Backward tracing** finds features nobody asked for.

## Prioritisation methods
| Method | How it works | Use when |
|---|---|---|
| MoSCoW | Must, should, could, won't | Quick agreement needed |
| Value versus effort | Two-by-two grid | Limited capacity |
| Weighted scoring | Score against criteria | Decision must be defensible |
| Kano | Basic, performance, delight | Customer experience |

Regulatory requirements are always *must*.

## Assessing a change request
Check impact on benefit, cost, schedule, other requirements, risk and compliance. Then recommend to approve, defer or reject, with reasons.

## How to answer on this topic
**Likely question:** *A regulator changes disclosure rules midway through a lending app project. How should the business analyst respond?*

::: outline
Context | A mandatory external change
Trace | Use the matrix to find affected designs and tests
Assess | Cost, time and compliance impact
Prioritise | Move to must; defer a could item
Approve | Governance sign-off and new baseline
Judgement | Traceability turns a crisis into a calculation
:::

**Conclusion you can adapt:** Requirements will change. The discipline is knowing the cost of each change before agreeing to it.

Sources: general
=== strategy-analysis | Session 14 | Strategy analysis: current to future state | Business analysis | Diagnosing the need, defining the future state, assessing risk and choosing a change strategy.
Strategy analysis establishes the real need before anyone designs a solution. It moves from where the organisation is, to where it should be, to the best way of getting there.

## The four tasks
::: flow Strategy analysis
Analyse current state | Need, capability, root cause
Define future state | Goals, constraints, value
Assess risks | Likelihood, impact, tolerance
Define change strategy | Options, gap, transition
:::

## Worked example: insurance claims
| Dimension | Current state | Future state | Gap to close |
|---|---|---|---|
| Process | Manual documents | Digital submission | Workflow redesign |
| Technology | Isolated legacy systems | API-linked platform | Integration |
| Data | Incomplete and delayed | Real time | Data governance |
| People | Paper handlers | Exception specialists | Reskilling |
| Customer | Waits for updates | Tracks the claim | App and alerts |

## Tools that help
- **Five whys and fishbone** for root cause
- **SWOT** for internal and external position
- **PESTLE** for the environment
- **Capability analysis** for gaps
- **Business case** for cost against benefit

## Choosing the change strategy
| Option | Advantage | Disadvantage | Suits |
|---|---|---|---|
| Build | Control, differentiation | Slow and costly | Core capability |
| Buy | Speed | Less unique | Standard needs |
| Partner | Shared risk and expertise | Dependence | Fast-moving technology |
| Do nothing | No cost now | Falling behind | Weak business case |

Always include *do nothing*. It is the baseline for the business case.

## Risks in moving to the future state
| Risk | Mitigation |
|---|---|
| Staff resistance | Early involvement, training |
| Integration failure | Phased rollout, parallel run |
| Regulatory delay | Consult compliance from the start |
| Benefits not realised | Named owner and measures |

## How to answer on this topic
**Likely question:** *Conduct a strategy analysis for a regional bank facing fintech competition.*

::: outline
Current state | Trust and deposits, slow processes, old systems
Need | Customers leave for faster credit
Future state | Same-day SME loans on digital data
Options | Build, buy, partner, do nothing
Recommendation | Partner for the front end; keep credit decision and compliance
Roadmap | Pilot, scale, integrate, with measures
:::

**Conclusion you can adapt:** Strategy analysis earns its cost by preventing expensive answers to the wrong question.

Sources: general
=== requirements-analysis-design | Session 15 | Requirements analysis and design definition | Business analysis | Specify, verify, validate, design and recommend, with worked requirements.
This stage turns raw needs into requirements that can be built and designs that can be compared. It ends with a recommendation based on value, not on features.

## From need to solution
::: flow Requirements to solution
Specify and model | Write and diagram requirements
Verify | Is it written correctly?
Validate | Is it the right requirement?
Architecture | Do the requirements fit together?
Design options | Alternatives and allocation
Recommend | Compare value and choose
:::

**Verification** checks quality. **Validation** checks alignment with the business need. A requirement can pass the first and fail the second.

## Functional and non-functional requirements
| Type | Example for a payment app |
|---|---|
| Functional | User can send money using a UPI ID |
| Performance | 95% of payments confirm within 5 seconds |
| Security | Device binding and PIN for every payment |
| Availability | 99.9% monthly uptime |
| Usability | First payment within three minutes of install |
| Compliance | Payment data stored in India |

*Targets are illustrative.*

## Writing a good requirement
| Weak | Strong |
|---|---|
| "The app should be fast" | "The balance screen loads within 2 seconds on 4G" |
| "Loans are easy to get" | "An existing customer can apply in five fields or fewer" |

**User story:** *As a* small trader, *I want* to see my loan eligibility from UPI sales, *so that* I can plan stock. **Acceptance criterion:** given six months of transactions, when I consent, then I see a limit within 10 seconds.

## Models to use
| Model | Shows |
|---|---|
| Process map (BPMN) | Steps, hand-offs, decisions |
| Use case | User and system interaction |
| Data model | Entities and relationships |
| Decision table | Business rules |
| Wireframe | Screen layout |

## Comparing design options
| Criterion (weight) | Build | Buy | Partner |
|---|---|---|---|
| Value to customer (30%) | 4 | 3 | 4 |
| Cost (25%) | 2 | 3 | 4 |
| Speed (20%) | 2 | 4 | 4 |
| Risk and compliance (25%) | 4 | 4 | 3 |
| **Weighted score** | **3.10** | **3.45** | **3.75** |

*Illustrative scores out of 5.* Partner leads, but its weaker compliance score means the contract needs audit rights and data controls. That is the kind of comment that turns a table into analysis.

## How to answer on this topic
**Likely question:** *Define requirements and recommend a design for a digital onboarding solution.*

::: outline
Need | High abandonment
Requirements | Functional and non-functional, with measures
Model | Process flow
Verify and validate | How each is checked
Options | Weighted comparison
Recommendation | Choice, main risk and mitigation
:::

**Conclusion you can adapt:** A requirement is ready when it can be tested. A design is ready when its trade-offs are explicit.

Sources: general
=== solution-evaluation | Session 16 | Solution evaluation and KPIs | Business analysis | Measuring value after launch, diagnosing limits and recommending action.
Solution evaluation asks whether a live solution delivers the value it promised, and what stops it doing more. It differs from testing, which only asks whether the solution works.

## The five tasks
::: flow Solution evaluation
Measure performance | Choose and collect KPIs
Analyse measures | Compare with target and trend
Assess solution limits | Defects, design, capacity
Assess enterprise limits | Culture, skills, process
Recommend action | Improve, replace or retire
:::

## KPI framework
| Dimension | KPI for a digital lending product | Type |
|---|---|---|
| Efficiency | Application-to-disbursal time | Leading |
| Customer value | Completion rate, NPS | Leading |
| Financial | Cost per loan, return on investment | Lagging |
| Risk | 30-day delinquency, fraud rate | Lagging |
| Inclusion | Share of new-to-credit borrowers | Lagging |
| Operations | Error and downtime rate | Leading |

Use both types. Leading measures warn early; lagging measures prove value.

## Reading the results: worked example
| KPI | Target | Actual | Reading |
|---|---|---|---|
| Disbursal time | 24 hours | 6 hours | Exceeded |
| Completion rate | 60% | 38% | Missed |
| 30-day delinquency | 3% | 5.5% | Missed |

*Illustrative data.*

**Diagnosis:** the system is fast, but most applicants leave and those who stay are riskier. That suggests good borrowers find the form too intrusive and the scorecard is too loose. **Speed was the wrong measure of success.** The recommendation is to shorten the form for known customers and recalibrate the scorecard before scaling.

## Return on investment
ROI = (benefit − cost) ÷ cost. If annual benefit is ₹1.5 crore and cost is ₹1.2 crore, ROI is 25%. State what is excluded, such as reputation or inclusion.

## Options after evaluation
| Finding | Action |
|---|---|
| Value delivered | Scale |
| Solution defect | Fix or enhance |
| Organisational barrier | Train, change process or incentives |
| Need has changed | Replace or retire |

## How to answer on this topic
**Likely question:** *Design an evaluation framework for a bank's AI chatbot.*

::: outline
Objective | Value expected, not features
KPIs | Table across six dimensions
Baseline | Performance before launch
Diagnosis | Separate solution limits from organisational limits
Action | Decision rule: scale, fix or stop
Judgement | Deflected calls mean little if the issue is unresolved
:::

**Conclusion you can adapt:** A solution succeeds when the need is met, not when the system goes live.

Sources: general
=== ba-competencies | Session 17 | Key competencies of a business analyst | Business analysis | Six competency groups and how each one shows up in fintech work.
A business analyst's value comes from judgement and communication as much as technique. In fintech, regulatory knowledge and data literacy carry extra weight.

## The six competency groups
| Competency | Includes | In a fintech project |
|---|---|---|
| Analytical thinking and problem solving | Systems, conceptual and creative thinking | Finding why applicants drop off |
| Behavioural characteristics | Ethics, accountability, trust | Raising a data-consent problem |
| Business knowledge | Industry, organisation, methods | Knowing how lending makes money |
| Communication | Verbal, written, listening | Explaining model risk to the board |
| Interaction | Facilitation, negotiation, leadership | Settling sales versus risk |
| Tools and technology | Office, modelling, analytics tools | SQL, dashboards, process maps |

## Business analyst, product manager and project manager
| Role | Owns | Asks |
|---|---|---|
| Business analyst | Need and requirements | Are we solving the right problem? |
| Product manager | Product vision and market | What should we build next? |
| Project manager | Time, cost, scope | Will we deliver as planned? |

Roles overlap, especially in agile teams.

## How AI is changing the role
AI can draft requirements, summarise interviews and find patterns in data. It cannot own accountability, read organisational politics or decide a fair trade-off. The role therefore moves from documentation towards judgement.

## Building competence
::: flow Development path
Assess | Rate yourself against the six groups
Prioritise | Choose the gap that hurts most
Practise | Real cases and mentoring
Evidence | Portfolio of decisions, not documents
:::

## How to answer on this topic
**Likely question:** *Which competencies matter most for a business analyst in fintech, and why?*

::: outline
Position | Analytical thinking, business knowledge and interaction
Framework | Six groups
Application | One project situation for each
Trade-off | Deep technical skill versus stakeholder skill
Recommendation | Hire for judgement, train for tools
:::

**Conclusion you can adapt:** Tools change quickly. The durable skill is asking the question that changes the decision.

Sources: general
=== ba-techniques | Session 18 | Business analysis techniques: which to use when | Business analysis | A selection guide with purpose, output and a fintech example for each technique.
Choose a technique by the decision it supports, not by familiarity. Two or three well-applied techniques beat a list of ten.

## Technique selection matrix
| Purpose | Technique | Output |
|---|---|---|
| Understand the environment | PESTLE, SWOT, Porter's five forces | Strategic position |
| Find causes | Five whys, fishbone | Root cause |
| Map work | Process map, SIPOC | Bottlenecks |
| Capture needs | User stories, use cases | Requirements |
| Decide | Decision matrix, decision tree | Ranked options |
| Prioritise | MoSCoW, Kano | Ordered backlog |
| Justify | Cost–benefit, NPV | Business case |
| Control risk | Risk register | Mitigation plan |
| Measure | Balanced scorecard, KPIs | Performance view |

## SWOT: a traditional bank facing fintechs
::: matrix SWOT
Strengths | Internal | Trust, deposits, licence
Weaknesses | Internal | Legacy systems, slow decisions
Opportunities | External | Partnerships, payment data, co-lending
Threats | External | Platforms owning the customer, margin pressure
:::

Turn it into strategy by pairing: *use trust (S) to win co-lending partners (O)*.

## Root cause: why do customers abandon KYC?
::: flow Five whys
Why abandon? | The process takes 20 minutes
Why so long? | Documents are uploaded twice
Why twice? | Two systems store them separately
Why separate? | They were bought by different teams
Why? | No one owns end-to-end onboarding
:::

The fix is ownership and integration, not a better-looking screen.

## Risk register format
| Risk | Likelihood | Impact | Response | Owner |
|---|---|---|---|---|
| Data breach | Medium | High | Encrypt, test, monitor | CISO |
| Vendor failure | Low | High | Exit plan, second supplier | Procurement |
| Low adoption | Medium | Medium | Pilot, incentives, assisted support | Product |

## Business model canvas in one line each
Customer segments, value proposition, channels, relationships, revenue, key resources, key activities, partners, costs. Use it to compare two fintech models quickly.

## How to answer on this topic
**Likely question:** *Select and apply suitable techniques to improve a bank's loan approval process.*

::: outline
Problem | Slow approval, high drop-off
Choice | Process map, five whys, decision matrix, with reasons
Application | Apply each briefly to the case
Finding | Duplicate checks and unclear ownership
Recommendation | Single data capture and tiered approval
Measures | Approval time, completion, delinquency
:::

**Conclusion you can adapt:** A technique is worth using only if its output would change the decision.

Sources: general
