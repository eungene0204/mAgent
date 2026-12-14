import unittest
from unittest.mock import patch
import agent as a

class Workflow(unittest.TestCase):
    def setUp(self):
        self.data=dict(title='Chart',source='https://example.org',url='https://example.org',meta='2025',card='',version='1')
        self.d=a.draft('chart',self.data)
        self.s=dict(items={'chart':self.d},paused=False)

    def apply(self,op,**kwargs):
        a.change(self.s,dict(op=op,slug='chart',rev=len(self.d['history']),**kwargs))

    def approve(self):
        self.apply('approve',hook='Compare countries.',verified=True,due=0)

    def test_unverified(self):
        with self.assertRaises(ValueError): self.apply('approve',hook='Compare countries.',verified=False,due=0)

    def test_flow(self):
        self.approve()
        with patch('agent.snapshot',return_value=dict(self.data,version='2')):
            a.tick(self.s)
            self.assertEqual(self.d['state'],'blocked')
            self.approve()
            self.s['paused']=True
            a.tick(self.s)
            self.assertEqual(self.d['state'],'scheduled')
            self.s['paused']=False
            a.tick(self.s)
            receipt=self.d['receipt']
            a.tick(self.s)
            self.assertTrue(receipt and receipt==self.d['receipt'])
            self.assertEqual(sum(h[1]=='simulated' for h in self.d['history']),1)
            for _ in range(2): self.apply('demo')
            self.assertEqual(self.d['metrics'],[4,2])
            self.apply('metrics',csv='sessions,explored\n10,3')
            self.assertEqual(self.d['metrics'],[10,3])

    def test_edit(self):
        self.approve()
        self.d['hook']='changed'
        with patch('agent.snapshot',return_value=self.data): a.tick(self.s)
        self.assertEqual(self.d['state'],'blocked')

    def test_default_hooks(self):
        for variant in ('A','B'):
            self.d=self.s['items']['chart']=a.draft('chart',self.data,variant)
            self.apply('approve',hook=self.d['hook'],verified=True,due=0)
            self.assertEqual(self.d['state'],'scheduled')
