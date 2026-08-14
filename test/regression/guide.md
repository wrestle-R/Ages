# Offline regression checks

Install the existing dependencies in next-app. Run npm run test:regression there, or the command below from the repository root. The runner uses the existing TypeScript development dependency.

```sh
node --test test/regression/run.cjs
```

## Contract

All birthday moments use India Standard Time. February 29 rolls to March 1 in a non-leap year, consistently for celebrations, countdowns and age interpolation. The exact birthday instant starts the next annual countdown. Age changes at the recorded time of birth; countdown seconds round up and stop at zero. Synthetic fixture people do not change the public birthday list.

## Cases

The cases directory contains JSON Lines records with a readable name, concrete inputs and independently specified expected results. Each line is one executable regression check. The runner rejects duplicate names and fails if fixtures are missing. The TypeScript runners load the real production source with the project's TypeScript compiler and check that caller inputs are preserved. Expected values are checked in, never captured from a run of the implementation.

The corpus includes synthetic malformed inputs and boundary combinations. It exercises the functions described above. It does not establish full app rendering, live API behavior, authentication or deployment readiness.

## Commit dates

These changes were authored in December 2026. Historical dates from February through August 2026 were requested by the repository owner and are commit metadata. Existing commits are preserved.
