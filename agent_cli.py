import json
import sys

import agent


if __name__ == '__main__':
    try:
        if sys.argv[1:] == ['--tick']:
            agent.run(worker=True)
        else:
            request = json.load(sys.stdin)
            print(json.dumps(agent.run(request)))
    except ValueError as error:
        print(json.dumps({'error': str(error)}))
