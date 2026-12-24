export const internships = [
  {
    id: 'yuvaintern',
    role: 'Salesforce Developer Intern',
    company: 'YuvaIntern',
    period: '11 Nov 2026 – 6 Jan 2027 · Remote',
    status: 'Ongoing',
    project: {
      title: 'IntelliCare 360 – Service Cloud Support Automation',
      description: 'Support automation for a fictional NBFC support team, built in a Salesforce Developer org.',
      highlights: [
        'Case routing with record types, queues, assignment rules and Omni-Channel',
        'SLA entitlements, escalation rules and 15 Knowledge articles',
        'Apex trigger, handler and tests, including a 200-record bulk test',
      ],
      tech: ['Salesforce Service Cloud', 'Apex', 'Flow'],
      github: 'https://github.com/tuhin-mohanta-cse/salesforce_intelli360',
    },
  },
  {
    id: 'ewb',
    role: 'AWS with DevOps Intern',
    company: 'EWB Courses',
    period: '1 Month · Virtual · 2026',
    status: 'Completed',
    certificate: { id: 'EWB/INT/2026/9684', verify: 'https://ewbcourses.com/verify' },
    project: {
      title: 'AWS VPC Peering',
      description: 'Private network connection between two VPCs, with a bastion host for administration.',
      highlights: [
        'Two VPCs with public and private subnets and non-overlapping CIDRs',
        'Peering connection with forward and return routes',
        'Three EC2 instances secured with least-privilege security group rules',
      ],
      tech: ['AWS VPC', 'EC2', 'Security Groups', 'SSH'],
      github: 'https://github.com/tuhin-mohanta-cse/EWB-AWS-VPC-Peering-Complete-Project',
    },
  },
]
