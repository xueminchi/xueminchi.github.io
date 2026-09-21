"""Rebuild the two published SVG figures from libero-results.json.
Python 3 + matplotlib (validated with 3.11.2). Run from any directory:
    python plot_libero_results.py
No model weights, simulator, GPU or original training machine is required.
"""
import json
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.colors import LinearSegmentedColormap

BASE = Path(__file__).resolve().parent
DATA = json.loads((BASE / 'libero-results.json').read_text())
ROWS = DATA['rows']
COLORS = ['#8798a4', '#366c98', '#c99654', '#24796f']
BG, INK, MUTED = '#f5f5f5', '#1c1f23', '#58616c'
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 13,
                     'svg.fonttype': 'none', 'svg.hashsalt': 'openwam-libero-20260916',
                     'text.color': INK, 'axes.labelcolor': MUTED,
                     'xtick.color': MUTED, 'ytick.color': INK,
                     'figure.facecolor': BG, 'axes.facecolor': BG})
OUT = BASE / 'figures'
OUT.mkdir(exist_ok=True)

def save(fig, name):
    fig.savefig(OUT / (name + '.svg'), metadata={'Date': None})
    plt.close(fig)

fig, axes = plt.subplots(1, 2, figsize=(12.4, 5.4))
fig.subplots_adjust(left=.34, right=.99, top=.81, bottom=.14, wspace=.25)
for ax, key, title, subtitle in zip(axes, ['libero', 'libero_plus'],
        ['LIBERO · ID', 'LIBERO-PLUS · OOD'],
        ['2,000 trials / arm', '10,030 variants / arm']):
    rates = [100*r[key]['successes']/r[key]['trials'] for r in ROWS]
    ax.barh(range(4), rates, height=.48, color=COLORS, zorder=3)
    ax.set_xlim(0, 116)
    ax.set_ylim(3.5, -.5)
    ax.set_xticks([0,25,50,75,100])
    ax.set_yticks([])
    ax.grid(axis='x', color='#d5dce2', linewidth=.9, zorder=0)
    ax.tick_params(axis='x', length=0, pad=10)
    for spine in ax.spines.values():spine.set_visible(False)
    ax.text(0, 1.18, title, transform=ax.transAxes, fontsize=17, weight='medium')
    ax.text(0, 1.07, subtitle, transform=ax.transAxes, fontsize=11.5, color=MUTED)
    ax.set_xlabel('Success (%)', fontsize=12, labelpad=12)
    for i, rate in enumerate(rates):
        ax.text(rate+2.2, i, f'{rate:.2f}', va='center', fontsize=12)
for i, r in enumerate(ROWS):
    axes[0].text(-.09, i-.08, r['label'], ha='right', va='center',
                 transform=axes[0].get_yaxis_transform(), fontsize=14)
    axes[0].text(-.09, i+.24, r['budget'], ha='right', va='center',
                 transform=axes[0].get_yaxis_transform(), fontsize=11.5, color=MUTED)
save(fig, 'libero-transfer-results')

cats=ROWS[0]['plus_categories']
values=np.array([[r['plus_categories'][j]['rate'] for r in ROWS] for j in range(7)])
fig, ax=plt.subplots(figsize=(12.4,6.73))
fig.subplots_adjust(left=.37,right=.98,top=.79,bottom=.18)
cmap=LinearSegmentedColormap.from_list('success', ['#f0f1f1','#a6c5c1','#24796f','#0b5149'])
im=ax.imshow(values, vmin=0, vmax=100, cmap=cmap, aspect='auto')
ax.set_xticks(range(4), ['R0\nNo embodied', 'R1\nRobot only', 'R2\nEgo → robot','R3\nJoint'])
ax.xaxis.tick_top();ax.tick_params(length=0,pad=12)
ax.set_yticks(range(7), [f"{c['id']}   (n = {c['trials']:,})" for c in cats],fontsize=12.5)
ax.set_xticks(np.arange(-.5,4,1),minor=True);ax.set_yticks(np.arange(-.5,7,1),minor=True)
ax.grid(which='minor',color=BG,linewidth=4);ax.tick_params(which='minor',length=0)
for s in ax.spines.values():s.set_visible(False)
for (j,i),value in np.ndenumerate(values):
 ax.text(i,j,f'{value:.2f}%',ha='center',va='center',fontsize=13,color='white' if value>60 else INK)
fig.text(.04,.95,'LIBERO-PLUS · seven OOD perturbations',fontsize=18,weight='medium')
fig.text(.04,.90,'Success within each category; one trial per variant.',fontsize=12,color=MUTED)
cax=fig.add_axes([.37,.065,.36,.024]);bar=fig.colorbar(im,cax=cax,orientation='horizontal',ticks=[0,25,50,75,100])
bar.outline.set_visible(False);bar.ax.tick_params(length=0,labelsize=11)
fig.text(.75,.061,'Success (%)',fontsize=12,color=MUTED)
save(fig,'libero-plus-ood')
print('Wrote two SVG figures from verified counts.')
